// 生成 apngToGif 生产函数探针：从 content.js 提取函数源码，注入 mock UPNG 与测试帧
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const src = fs.readFileSync(path.join(ROOT, "content.js"), "utf8");

const startMark = "  const apngToGif = async (apngBlob) => {";
const endMark = "  // ========== 下载逻辑 ==========";
const s = src.indexOf(startMark);
const e = src.indexOf(endMark, s);
if (s < 0 || e < 0) throw new Error("无法定位 apngToGif 边界");
let fn = src.slice(s, e);
fn = fn.replace("const apngToGif", "window.__apngToGif");

const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>apngToGif probe</title></head><body>
<pre id="report">running...</pre>
<script src="../../libs/LZWEncoder.js"></script>
<script src="../../libs/NeuQuant.js"></script>
<script src="../../libs/GIFEncoder.js"></script>
<script>
// 合成 40x40 测试帧：主体实心(alpha255) + 残影 alpha 200→30 纵向渐变
const W=40,H=40;
const frame=new Uint8ClampedArray(W*H*4);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=(y*W+x)*4;
  let a=0,r=0,g=0,b=0;
  // 主体实心圆(下半)
  if(((x-20)**2+(y-28)**2)<100){a=255;r=90;g=190;b=60;}
  // 残影圆(上半)，alpha 纵向渐变，故意跨过 128
  if(((x-20)**2+(y-12)**2)<64){a=Math.max(20,Math.min(210,Math.round(210-(y-4)*8)));r=90;g=190;b=60;}
  frame[i]=r;frame[i+1]=g;frame[i+2]=b;frame[i+3]=a;
}
window.__testFrame=frame;
// mock UPNG：decode/toRGBA8 返回合成帧
window.UPNG={
  decode:()=>({width:W,height:H,frames:[{delay:100}]}),
  // 返回 ArrayBuffer（真实 UPNG.toRGBA8 的类型），覆盖「直接 [] 索引得 undefined」的陷阱
  toRGBA8:()=>[frame.buffer.slice(0)],
};
// patch GIFEncoder 捕获喂进去的 ImageData
const RealGIF=window.GIFEncoder;
window.__captured=[];
window.GIFEncoder=function(){
  const enc=new RealGIF();
  const orig=enc.addFrame;
  enc.addFrame=function(im,isImgData){
    window.__captured.push(new Uint8ClampedArray(im.data));
    return orig.call(this,im,isImgData);
  };
  return enc;
};

${fn}

(async()=>{
  const out=[];
  const push=(step,ok,detail)=>out.push({step,ok,detail});
  const fakeBlob={arrayBuffer:async()=>new ArrayBuffer(8)};
  let gifBlob;
  try{ gifBlob=await window.__apngToGif(fakeBlob); }
  catch(err){ push("apngToGif 正常返回",false,String(err)); }
  if(gifBlob){
    push("输出是 GIF blob",gifBlob.type==="image/gif"&&gifBlob.size>0,gifBlob.type+" size="+gifBlob.size);
    const cap=window.__captured[0];
    if(cap){
      // 1) 所有 alpha 必须是 0 或 255（抖动已量化）
      let nonBinary=0;
      for(let i=3;i<cap.length;i+=4) if(cap[i]!==0&&cap[i]!==255) nonBinary++;
      push("alpha 全为 0/255",nonBinary===0,"非二值像素="+nonBinary);
      // 2) 残影下半(y 8..16)仍有不透明点（二值化会全消失，抖动应保留）
      let lowerOpaque=0,upperOpaque=0;
      for(let y=4;y<20;y++)for(let x=12;x<28;x++){
        if(((x-20)**2+(y-12)**2)>=64)continue;
        const a=cap[(y*W+x)*4+3];
        if(y<12){if(a===255)upperOpaque++;}else{if(a===255)lowerOpaque++;}
      }
      push("残影下半保留不透明点",lowerOpaque>0,"上半="+upperOpaque+" 下半="+lowerOpaque);
      // 关键：原本全透明(a=0)的背景像素，抖动后不能被点亮成 a=255
      // （透明区 RGB 通常是 0,0,0 → 一旦变不透明就是纯黑块）
      let bgLit=0;
      for(let i=0;i<frame.length;i+=4){ if(frame[i+3]===0 && cap[i+3]===255) bgLit++; }
      push("透明背景未被点亮为黑",bgLit===0,"被点亮背景像素="+bgLit);
    }else push("捕获到编码帧",false,"no frame");
  }
  // 用纯 0/255 帧再跑一次，diff 必须为 0
  const pure=new Uint8ClampedArray(frame);
  for(let i=3;i<pure.length;i+=4) pure[i]=pure[i]>127?255:0;
  window.__testFrame2=pure;
  // 直接调用生产的 ditherAlpha 逻辑无法导出，这里用冻结的 UPNG 返回纯帧再编一次
  window.UPNG.toRGBA8=()=>[pure];
  window.__captured=[];
  try{ await window.__apngToGif({arrayBuffer:async()=>new ArrayBuffer(8)}); }
  catch(err){ push("纯二值帧第二次编码",false,String(err)+" / "+(err&&err.stack||"")); }
  const cap2=window.__captured[0];
  let diff2=0;
  if(cap2) for(let i=3;i<pure.length;i+=4){ if(pure[i]!==cap2[i]) diff2++; }
  push("纯二值帧抖动后无变化",diff2===0,"差异像素="+diff2);

  const failed=out.filter(o=>!o.ok);
  const pre=document.getElementById("report");
  pre.textContent=(failed.length?"FAIL "+failed.length+" 项\\n":"ALL PASS "+out.length+" 项\\n")+JSON.stringify(out,null,2);
})();
</script></body></html>`;

const outPath = path.join(__dirname, "probe.html");
fs.writeFileSync(outPath, html, "utf8");
console.log("wrote", outPath);
