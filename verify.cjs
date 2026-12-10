const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const path = require("node:path");
process.chdir(__dirname);
const read = name => fs.readFileSync(name, "utf8");
const ctx = {window:{}};
vm.runInNewContext(read("bank.js"),ctx);
const bank=ctx.window.BANK;
assert.equal(new Set(bank.map(i=>i.id)).size,bank.length);
for (const item of bank){
  for (const key of ["a","b","transfer"]){
    const q=item[key];
    assert.ok(q.q && q.why && q.options.length===2 && [0,1].includes(q.answer));
  }
  assert.ok(item.clue && item.subject && item.title);
}
let html=read("index.html").replace(/<link rel="stylesheet" href="style.css">/,()=>"<style>"+read("style.css")+"</style>");
for(const file of ["bank.js","app.js"]){
  const script=read(file);
  new vm.Script(script);
  const tag='<script defer src="'+file+'"></script>';
  assert.ok(html.includes(tag));
  html=html.replace(tag,"").replace("</body>",()=>"<script>"+script.replace(/<\/script/gi,"<\\/script")+"</script></body>");
}
assert.ok(!/<script[^>]+src=/i.test(html));
fs.mkdirSync("dist",{recursive:true});
fs.writeFileSync(path.join("dist","index.html"),html);
console.log(bank.length+" complete contrast sets validated. Offline package built.");
