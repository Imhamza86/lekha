/* Lekha's single source-of-truth transaction parser.
 * Conservative by design: multiple possible amounts are rejected, never guessed.
 * Browser speech recognition remains an external transcription layer; always review its transcript.
 */
(function(root){
"use strict";
const DEFAULT_NOTES={sale:"Cash sale",expense:"Business expense",credit:"Customer credit",payment:"Udhaar received"};
const DIGITS={"०":"0","१":"1","२":"2","३":"3","४":"4","५":"5","६":"6","७":"7","८":"8","९":"9"};
function normalizeDigits(value){return String(value??"").replace(/[०-९]/g,c=>DIGITS[c]).replace(/[٬،]/g,",").replace(/[٫]/g,".");}
function parseNumericToken(token){
 const clean=String(token).replace(/,/g,"");
 if(!/^(?:\d+)(?:\.\d+)?$/.test(clean))return null;
 const n=Number(clean);return Number.isFinite(n)&&n>0?n:null;
}
function parseAmount(input){
 const s=normalizeDigits(input).toLowerCase();
 const unitMatches=[...s.matchAll(/(\d[\d,]*(?:\.\d+)?)\s*(k|thousand|लाख|लाख़|lakh|lac|लाखों|हज़ार|हजार)\b?/giu)];
 if(unitMatches.length>1)return null;
 const numberTokens=[...s.matchAll(/(?:₹\s*)?(\d[\d,]*(?:\.\d+)?)/g)];
 if(!numberTokens.length)return null;
 // A transaction phrase with two independent numbers is ambiguous (e.g. quantity + price).
 // Never silently choose the first or largest number.
 if(unitMatches.length===1){
   const u=unitMatches[0], unit=String(u[2]).toLowerCase();
   const matchedStart=u.index, matchedEnd=matchedStart+u[0].length;
   const other=numberTokens.filter(m=>m.index!==matchedStart);
   if(other.length)return null;
   const base=parseNumericToken(u[1]);if(!base)return null;
   const multiplier=/^(k|thousand|हज़ार|हजार)$/i.test(unit)?1000:100000;
   const amount=base*multiplier;return Number.isSafeInteger(amount)?amount:null;
 }
 if(numberTokens.length!==1)return null;
 const token=numberTokens[0],before=s.slice(Math.max(0,token.index-8),token.index);
 const after=s.slice(token.index+token[0].length,token.index+token[0].length+20);
 // Do not accept an unmarked number if nearby words indicate a scale that was not parsed.
 if(/(?:lakh|lac|हजार|हज़ार|thousand|\bk)\s*$/i.test(before)||/^\s*(?:lakh|lac|हजार|हज़ार|thousand|k)\b/i.test(after))return null;
 return parseNumericToken(token[1]);
}
const INTENTS=[
 {type:"payment",re:/udhaar.*(?:wapas|mil|jama)|paid.*udhaar|received.*udhaar|वापस.*मिले|उधार.*वसूल|परत.*मिळाले|उधारी.*परत|उधार.*जमा|कर्ज.*फेड/i},
 {type:"credit",re:/udhaar|उधार|उधारी|credit|खाते में|उधार दिले|उधार दिला|उधार दिया|उधार दिए/i},
 {type:"expense",re:/kharcha|expense|spent|खर्च|खरेदी|खरीद|व्यय|खर्चा/i},
 {type:"sale",re:/sale|sales|bikri|विक्री|बेच|बिक्री|माल गया|विक्रय/i}
];
function detectType(input){const found=INTENTS.filter(x=>x.re.test(String(input)));if(!found.length)return null;return found[0].type;}
function cleanNote(input){
 return normalizeDigits(input).replace(/[₹,]/g," ").replace(/\b\d[\d,]*(?:\.\d+)?\b/g," ")
 .replace(/\s+/g," ").replace(/(आज|aaj|today|रुपये|रुपया|रु|rs\.?|rupees?|की बिक्री हुई|बिक्री हुई|का खर्च हुआ|खर्च हुआ|की|हुई)/gi," ").trim().slice(0,55);
}
function parseEntry(input,customers=[]){
 const raw=String(input||"").trim();if(!raw)return{error:"Please say or type a transaction first."};
 const amount=parseAmount(raw);if(amount===null)return{error:"I found an unclear amount. Use one amount only, for example “sale 2500” or “sale 25 lakh”. Please check the transcript."};
 const type=detectType(raw);if(!type)return{error:"I found the amount, but not the transaction type. Was it a sale, expense, udhaar given or repayment?"};
 let note=cleanNote(raw),customerId="";
 const matches=(Array.isArray(customers)?customers:[]).filter(c=>c?.name&&note.toLocaleLowerCase().includes(String(c.name).toLocaleLowerCase()));
 if(matches.length>1)return{error:"I found more than one customer name. Please select the correct customer manually."};
 if(matches.length===1){customerId=matches[0].id||"";note=note.replace(new RegExp(matches[0].name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"ig")," ").replace(/\s+/g," ").trim();}
 return{type,amount,note:note||DEFAULT_NOTES[type],...(customerId?{customerId}:{})};
}
const api={normalizeDigits,parseAmount,detectType,cleanNote,parseEntry};
if(typeof module!=="undefined"&&module.exports)module.exports=api;root.LekhaParser=api;
})(typeof window!=="undefined"?window:globalThis);
