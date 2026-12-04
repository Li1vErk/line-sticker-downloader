// 从真实 APNG 提取第一帧，压成 PNG base64，供 demo 内嵌对比
// 用法: node demo/gif-alpha/extract-frame.js [apng路径]
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const src = process.argv[2] || 'C:\\Users\\mxy\\Downloads\\FRIC 30_dric\\01_934559296_ANIMATION.png';
const ROOT = path.resolve(__dirname, '../..');

const sb = { console, Uint8Array, Uint8ClampedArray, Float32Array, Array, Math, Date };
sb.window = sb; sb.globalThis = sb;
vm.createContext(sb);
for (const l of ['pako.min.js', 'upng.min.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'libs', l), 'utf8'), sb, { filename: l });
}

const buf = fs.readFileSync(src);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const img = sb.UPNG.decode(ab);
const frames = sb.UPNG.toRGBA8(img);
const first = new Uint8ClampedArray(frames[0]);

// UPNG.encode 接受 RGBA buffer 数组；cnum=0 自动最小色
const png = sb.UPNG.encode([first.buffer], img.width, img.height, 0);
const b64 = Buffer.from(png).toString('base64');
const out = `window.REAL_FRAME={w:${img.width},h:${img.height},b64:"${b64}"};\n`;
fs.writeFileSync(path.join(__dirname, 'real-frame.js'), out);
console.log(JSON.stringify({ w: img.width, h: img.height, frames: frames.length, pngBytes: png.byteLength, b64Chars: b64.length }));
