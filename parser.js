/* Lekha transaction parser: conservative, deterministic and shared by UI + tests. */
(function(root){"use strict";
const DIGITS={"०":"0","१":"1","२":"2","३":"3","४":"4","५":"5","६":"6","७":"7","८":"8","९":"9"};
const DEFAULT_NOTES={sale:"Cash sale",expense:"Business expense",credit:"Customer credit",payment:"Udhaar received"};
function normalizeDigits(v){return String(v??"").replace(/[०-९]/g,c=>DIGITS[c]).replace(/[٬،]/g,",").replace(/[٫]/g,".");}
function parseAmount(input){
 const s=normalizeDigits(input).toLowerCase();
 const re=/(?:₹\s*)?(\d[\d,]*(?:\.\d+)?)(?:\s*(k|thousand|lakh|lac|लाख|लाख़|लाखों|हज़ार|हजार))?(?![\p{L}])/giu;
 const tokens=[...s.matchAll(re)];
 if(tokens.length!==1)return null;
 const m=tokens[0],raw=m[1].replace(/,/g,"");
 if(!/^\d+(?:\.\d+)?$/.test(raw))return null;
 const n=Number(raw);if(!Number.isFinite(n)||n<=0)return null;
 const unit=(m[2]||"").toLowerCase();
 const multiplier=/^(k|thousand|हज़ार|हजार)$/.test(unit)?1000:/^(lakh|lac|लाख|लाख़|लाखों)$/.test(unit)?100000:1;
 const amount=n*multiplier;
 if(!Number.isFinite(amount)||amount>Number.MAX_SAFE_INTEGER)return null;
 // An additional scale word without a parsed number is not silently ignored.
 const remainder=s.slice(m.index+m[0].length);
 if(/\b(?:k|thousand|lakh|lac|cr|crore|crores)\b|लाख|हज़ार|हजार|करोड़|करोड़/i.test(remainder))return null;
 return Math.round(amount*100)/100;
}
const INTENTS=[
 {type:"payment",re:/udhaar.*(?:wapas|mil|jama)|paid.*udhaar|received.*udhaar|वापस.*मिले|उधार.*वसूल|परत.*मिळाले|उधारी.*परत|उधार.*जमा|कर्ज.*फेड/i},
 {type:"credit",re:/udhaar|उधार|उधारी|credit|खाते में|उधार दिले|उधार दिला|उधार दिया|उधार दिए/i},
 {type:"expense",re:/kharcha|expense|spent|खर्च|खरेदी|खरीद|व्यय|खर्चा/i},
 {type:"sale",re:/sale|sales|bikri|विक्री|बेच|बिक्री|माल गया|विक्रय/i}
];
function detectType(input){const matches=INTENTS.filter(x=>x.re.test(String(input)));return matches.length?matches[0].type:null;}
function cleanNote(input){return normalizeDigits(input).replace(/[₹,]/g," ").replace(/\b\d[\d,]*(?:\.\d+)?\b/g," ").replace(/\s+/g," ").replace(/(आज|aaj|today|रुपये|रुपया|रु|rs\.?|rupees?|की बिक्री हुई|बिक्री हुई|का खर्च हुआ|खर्च हुआ|की|हुई)/gi," ").trim().slice(0,55);}
function parseEntry(input,customers=[]){
 const raw=String(input||"").trim();if(!raw)return{error:"Please say or type a transaction first."};
 const amount=parseAmount(raw);if(amount===null)return{error:"I found an unclear amount. Use one amount only, for example “sale 2500” or “sale 25 lakh”. Please check the transcript."};
 const type=detectType(raw);if(!type)return{error:"I found the amount, but not the transaction type. Was it a sale, expense, udhaar given or repayment?"};
 let note=cleanNote(raw),customerId="";
 const found=(Array.isArray(customers)?customers:[]).filter(c=>c?.name&&note.toLocaleLowerCase().includes(String(c.name).toLocaleLowerCase()));
 if(found.length>1)return{error:"I found more than one customer name. Please select the correct customer manually."};
 if(found.length===1){customerId=found[0].id||"";const escaped=String(found[0].name).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");note=note.replace(new RegExp(escaped,"ig")," ").replace(/\s+/g," ").trim();}
 return{type,amount,note:note||DEFAULT_NOTES[type],...(customerId?{customerId}:{})};
}
const api={normalizeDigits,parseAmount,detectType,cleanNote,parseEntry};
if(typeof module!=="undefined"&&module.exports)module.exports=api;root.LekhaParser=api;
})(typeof window!=="undefined"?window:globalThis);
