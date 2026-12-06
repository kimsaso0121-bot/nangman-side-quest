const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
test('approved brand and detail typography shrink without changing header or divider geometry',()=>{
 const css=fs.readFileSync('update.css','utf8');
 for(const s of ['.topbar .brand-title{font-size:23px}', '.topbar .seal{width:36px;height:38px;font-size:9px}', '#questDetail>header h2{font-size:28px}', '.topbar .brand-title{font-size:19px}', '.topbar .seal{width:28px;height:30px;font-size:7px}'])assert(css.includes(s),s);
 assert(css.includes('left:12.5%;width:75%;height:1px'));
});

test('compact quest typography and spacing stay inside the mobile breakpoint',()=>{
 const css=fs.readFileSync('update.css','utf8');
 const mobile=css.match(/@media\(max-width:820px\)\{\s*\.controls>label\.difficulty-control[^\n]*\n([\s\S]*?)\n\}/)[1];
 for(const s of ['.intro h1{font-size:clamp(23px,6.65vw,24px)}', '.quest{min-height:60px;padding-top:6px;padding-bottom:6px}', '.quest strong{font-size:16px;line-height:1.35}', 'width:42px!important', 'height:42px!important', '#questDetail>header{padding-bottom:17px}', '#questDetail>header h2{font-size:24px}', '.detail-body{padding-top:12px}'])assert(mobile.includes(s),s);
});
