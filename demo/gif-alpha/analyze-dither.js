// 用真实 APNG 跑生产 ditherAlpha，统计透明背景被点亮的像素数
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const APNG = process.argv[2] || "C:\\Users\\mxy\\Downloads\\FRIC 30_dric\\01_934559296_ANIMATION.png";

const sandbox = { console, Uint8Array, Uint8ClampedArray, Float32Array, Array, Math, Date, Blob };
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const lib of ["pako.min.js", "upng.min.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, "libs", lib), "utf8"), sandbox);
const UPNG = sandbox.UPNG;

// 提取生产 ditherAlpha（从 apngToGif 函数体里）
const src = fs.readFileSync(path.join(ROOT, "content.js"), "utf8");
const s = src.indexOf("const ditherAlpha = (frame) => {");
const e = src.indexOf("};", s) + 2;
const ditherSrc = src.slice(s, e);
// ditherAlpha 闭包引用 gw/gh，在同上下文定义
vm.runInContext("var gw=370,gh=300;" + ditherSrc + "\nglobalThis.__dither=ditherAlpha;", sandbox);

const buf = fs.readFileSync(APNG);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const img = UPNG.decode(ab);
const frames = UPNG.toRGBA8(img);

const f0 = new Uint8ClampedArray(frames[0]);
const out = sandbox.__dither(f0);

let origA0_to_255 = 0, origA0_to_255_black = 0;
let semi_to_255 = 0, semi_to_0 = 0;
for (let i = 0; i < f0.length; i += 4) {
  const oa = f0[i + 3], na = out[i + 3];
  if (oa === 0 && na === 255) {
    origA0_to_255++;
    if (out[i] < 20 && out[i+1] < 20 && out[i+2] < 20) origA0_to_255_black++;
  }
  if (oa > 0 && oa < 255) { if (na === 255) semi_to_255++; else semi_to_0++; }
}
console.log(JSON.stringify({
  totalPixels: f0.length / 4,
  origA0_became_255: origA0_to_255,
  origA0_became_255_and_black: origA0_to_255_black,
  semi_became_255: semi_to_255,
  semi_became_0: semi_to_0,
}, null, 2));
