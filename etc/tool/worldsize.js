/* worldsize.js
 * Read our maps and dump world size in square meters, files, and screenfuls.
 * It's easy, maps begin with a simple hex dump.
 */

const fs = require("fs");

const srcdir = "src/data/map";

const total = {
  tilec: 0,
  filec: 0,
};

function readMapSize(src, path) {
  let w=0, h=0, lineno=0;
  for (let line of src.toString("utf8").split("\n")) {
    line = line.trim();
    if (!line) break;
    lineno++;
    if (!w) w = line.length;
    else if (w !== line.length) throw new Error(`${path}:${lineno}: Expected 0 or ${w} bytes, found ${line.length}`);
    h++;
  }
  w >>= 1; // We were counting bytes of hexdump; actual width is half.
  return w * h;
}

for (const base of fs.readdirSync(srcdir)) {
  const path = srcdir + "/" + base;
  const src = fs.readFileSync(path);
  const size = readMapSize(src, path);
  total.tilec += size;
  total.filec += 1;
};

const screensize = 20 * 10; // 320x160 framebuffer of 16x16 tiles.
total.screenc = Math.floor(total.tilec / screensize);

console.log(`${srcdir}: ${total.filec} maps, ${total.tilec} m**2, ${total.screenc} screenfuls.`);
