const fs=require('fs');const D='Drive-Upload/Video_10_Not_My_Son/';
eval(fs.readFileSync('/Users/administrator/Desktop/Youtube Automation Setup/apps_script/Code.gs','utf8')+`
;const m=parseMeta_(fs.readFileSync(D+'metadata.json','utf8'));const r=buildResource_(m);
console.log(JSON.stringify(r.status),r.snippet.title,r.snippet.title.length,r.snippet.categoryId);
console.log('tags',r.snippet.tags.length,r.snippet.tags.map(t=>t.includes(' ')?t.length+2:t.length).reduce((a,b)=>a+b+1,-1),'of 500');
for(const l in r.localizations)console.log(l,r.localizations[l].title,r.localizations[l].title.length,r.localizations[l].description.length);
console.log('angle',/[<>]/.test(JSON.stringify(r)));`);
