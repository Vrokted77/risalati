// ready messages: add new ones at the end only, links store their number
const READY=["صباحكِ نور وعطاء، شكرًا لجهودكِ الجميلة مع طالباتنا.", "صباح الخير يا معلّمتنا الغالية، حضوركِ يصنع فرقًا كل يوم.", "نبدأ يومنا بالشكر لكِ، فأنتِ قدوة نفخر بها.", "صباحٌ يتجدّد برؤيتكِ وسماع صوتكِ.", "صباح الورد لمن يجعل حضورها أوّل اليوم أجمل.", "صباحكِ يشبه ابتسامتكِ، يترك في القلب أثرًا جميلًا.", "ما أجمل الصباح حين يبدأ بضحكتكِ وحديثكِ.", "صباحٌ يليق بقلبكِ، فيه من الفرح بقدر ما تمنحين من جمال.", "شكرًا لأنكِ تزرعين في طالباتنا كل صباح شيئًا جميلًا.", "صباح العطاء لمعلّمةٍ تصنع الفرق بصمت.", "يومكِ مليء بالتوفيق، وقلبكِ مليء بالرضا.", "أسبوع موفّق مليء بالإنجاز، وجزاكِ الله خيرًا على ما تقدّمين."];
// Arabic letters take one byte instead of two, so links stay short
const pack=s=>[...s].flatMap(c=>{const n=c.codePointAt(0);return n<128&&n!==14?[n]:n>=0x600&&n<0x680?[n-0x600+128]:[14,n>>16,n>>8&255,n&255]});
const unpack=b=>{let s='';for(let i=0;i<b.length;i++){const n=b[i];if(n===14){s+=String.fromCodePoint(b[i+1]<<16|b[i+2]<<8|b[i+3]);i+=3}else s+=String.fromCharCode(n<128?n:n-128+0x600)}return s};
const packMsg=o=>{const r=READY.indexOf(o.m)+1,t=pack(o.t||'');return new Uint8Array([r,t.length,...t,...(r?[]:pack(o.m))])};
const unpackMsg=b=>({t:unpack(b.slice(2,2+b[1])),m:b[0]?READY[b[0]-1]:unpack(b.slice(2+b[1]))});
