// 用真实 APNG 分析帧结构与像素分布，定位抖动后纯黑的根因
const fs = require("fs");
const vm = require("vm");

const PNG = process.argv[2] || "/c/Users/mxy/Downloads/FRIC 30_dric/01_934559296_ANIMATION.png";
const sandbox = { console };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync("libs/pako.min.js", "utf8"), sandbox);
if (!sandbox.pako) sandbox.pako = sandbox.window.pako;
vm.runInContext(fs.readFileSync("libs/upng.min.js", "utf8"), sandbox);
const UPNG = sandbox.UPNG || sandbox.window.UPNG;

const buf = fs.readFileSync(PNG);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const img = UPNG.decode(ab);
const frames = UPNG.toRGBA8(img);
console.log(`尺寸 ${img.width}x${img.height} 帧数 ${frames.length} 每帧字节 ${frames[0].byteLength} (期望 ${img.width*img.height*4})`);

function analyze(frame, label) {
  const f = new Uint8Array(frame);
  const b = { a0: 0, a1_127: 0, a128_254: 0, a255: 0 };
  const rgbOfA0 = new Map();
  let allBlack = 0;
  for (let i = 0; i < f.length; i += 4) {
    const a = f[i + 3];
    if (a === 0) {
      b.a0++;
      const key = `${f[i]},${f[i+1]},${f[i+2]}`;
      rgbOfA0.set(key, (rgbOfA0.get(key) || 0) + 1);
    } else if (a < 128) b.a1_127++;
    else if (a < 255) b.a128_254++;
    else b.a255++;
    if (f[i] === 0 && f[i+1] === 0 && f[i+2] === 0) allBlack++;
  }
  const topA0 = [...rgbOfA0.entries()].sort((x, y) => y[1] - x[1]).slice(0, 5);
  console.log(`  ${label} alpha分布=`, JSON.stringify(b), "纯黑像素=", allBlack);
  console.log(`  ${label} 透明像素RGB top5=`, JSON.stringify(topA0));
}
frames.slice(0, 3).forEach((f, i) => analyze(f, `帧${i}`));

// 关键：检查是否有 a=0 但 RGB 非黑的像素（抖动点亮后会显示成彩色脏点）
// 以及 a 在中间值(半透明)的比例——这决定抖动影响面
const f0 = new Uint8Array(frames[0]);
let semiCount = 0, semiRGB = new Map();
for (let i = 0; i < f0.length; i += 4) {
  const a = f0[i + 3];
  if (a > 0 && a < 255) {
    semiCount++;
    const key = `${f0[i]},${f0[i+1]},${f0[i+2]}`;
    semiRGB.set(key, (semiRGB.get(key) || 0) + 1);
  }
}
console.log("半透明像素总数=", semiCount, "占比=", (semiCount / (img.width*img.height) * 100).toFixed(1) + "%");
console.log("半透明像素RGB top5=", JSON.stringify([...semiRGB.entries()].sort((x,y)=>y[1]-x[1]).slice(0,5)));
