// 用真实 APNG 跑生产 apngToGif 逻辑，导出 GIF 落盘，定位纯黑根因
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const APNG = process.argv[2] || "C:\\Users\\mxy\\Downloads\\FRIC 30_dric\\01_934559296_ANIMATION.png";
const OUT = process.argv[3] || path.join(__dirname, "repro-out.gif");
const ROOT = path.resolve(__dirname, "../..");

// 沙箱加载所有依赖（浏览器全局风格）
const sandbox = { console, Uint8Array, Uint8ClampedArray, Float32Array, Array, Math, Date, Blob };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const lib of ["pako.min.js", "upng.min.js", "LZWEncoder.js", "NeuQuant.js", "GIFEncoder.js"]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, "libs", lib), "utf8"), sandbox, { filename: lib });
}
const UPNG = sandbox.UPNG;

// 从 content.js 提取生产函数
const src = fs.readFileSync(path.join(ROOT, "content.js"), "utf8");
const s = src.indexOf("  const apngToGif = async (apngBlob) => {");
const e = src.indexOf("  // ========== 下载逻辑 ==========", s);
let fn = src.slice(s, e).replace("const apngToGif =", "var apngToGif =");
// 在末尾追加导出
fn += "\nglobalThis.__apngToGif = apngToGif;";
// ImageData mock
sandbox.ImageData = function (data, w, h) { this.data = data; this.width = w; this.height = h; };
vm.runInContext(fn, sandbox);

const buf = fs.readFileSync(APNG);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

(async () => {
  const fakeBlob = { arrayBuffer: async () => ab };
  const gif = await sandbox.__apngToGif(fakeBlob);
  const u8 = new Uint8Array(await gif.arrayBuffer());
  fs.writeFileSync(OUT, Buffer.from(u8));
  console.log("GIF 写出:", OUT, u8.length, "bytes");
})().catch((err) => { console.error("转换失败:", err); process.exit(1); });
