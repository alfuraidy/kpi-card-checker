const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
assert(!/script src=|fetch\(|https?:\/\//.test(html));
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const sandbox={module:{exports:{}}};vm.runInNewContext(js,sandbox);
const {parseCSV,audit,summary,SAMPLE}=sandbox.module.exports;
const a=audit(parseCSV(SAMPLE));
assert.deepEqual(JSON.parse(JSON.stringify(summary(a))),{cards:3,errors:4,reviews:2,clear:1});
assert(a[0].issues.some(x=>x.code==='denominator'));
assert(a[2].issues.some(x=>x.code==='range_target'));
assert.equal(parseCSV('\uFEFFname;formula\r\n"اسم; آخر";"A / B"')[0].name,'اسم; آخر');
assert.equal(parseCSV('اسم المؤشر\tالمعادلة\nاسم\tأ ÷ ب')[0].formula,'أ ÷ ب');
assert.equal(parseCSV('name,formula\n"first\nsecond","x, ""y"""')[0].formula,'x, "y"');
assert.throws(()=>parseCSV('name,formula\na,"broken'));
assert.throws(()=>parseCSV('name,formula\na,x,z'));
assert(audit([{id:'x'},{id:'X'}]).every(row=>row.issues.some(i=>i.code==='duplicate_id')));
assert(audit([{unit:'percent',baseline:'٧٢',target:'٦٠',direction:'up',formula:'أ ÷ ب × ١٠٠'}])[0].issues.some(i=>i.code==='direction'));
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.value='';this.disabled=false;this.textContent=''}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 addEventListener(k,f){this.handlers[k]=f}
 click(){if(this.handlers.click)this.handlers.click({target:this})}
}
const elements={};const document={getElementById:k=>elements[k]??=(new Element(k)),createElement:k=>new Element(k),createTextNode:s=>s};
vm.runInNewContext(js,{document});
elements.sample.click();
assert.equal(elements.download.disabled,false);
assert.match(elements.status.textContent,/3/);
assert.equal(elements.report.children.length,4);
elements.input.value='bad';elements.run.click();
assert.match(elements.status.textContent,/عناوين/);
assert.equal(elements.download.disabled,true);
elements.clear.click();assert.equal(elements.input.value,'');
console.log('PASS: sample, numeric rules, CSV variants and errors, duplicate IDs, RTL inputs, sample/run/clear interface handlers.');