import {parseRateCardCsv} from '/rate-card-csv.js';
import {buildPrompt,parseAssistantAnswer} from '/interpretation.js';
const $=id=>document.getElementById(id);
let intakeSource='customer';let lastEstimate=null;let uploadedRateCard=null;
const status=(id,message,type='')=>{$(id).textContent=message;$(id).className=`message ${type}`;};
for(const [id,source] of [['customerTab','customer'],['employeeTab','employee']]){
  $(id).addEventListener('click',()=>{
    intakeSource=source;
    $('customerTab').classList.toggle('active',source==='customer');
    $('employeeTab').classList.toggle('active',source==='employee');
    status('aiStatus',source==='customer'?'Customer-submitted information selected.':'Employee-entered information selected.');
  });
}
$('rateCardFile').addEventListener('change',async e=>{
  try{
    const file=e.target.files?.[0];if(!file)return;
    if(file.size>100000)throw new Error('File must be below 100 KB.');
    const card=parseRateCardCsv(await file.text());
    uploadedRateCard=card;
    status('ratesStatus',`Loaded ${Object.keys(card).length} sample-format pricing rows from ${file.name}. Rates remain in this browser session.`, 'ok');
  }catch(err){uploadedRateCard=null;status('ratesStatus',err.message,'error');}
});
const scope=()=>({project:$('project').value,area:Number($('area').value),demolition:$('demolition').checked,plumbing:$('plumbing').checked,electrical:$('electrical').checked,...(uploadedRateCard?{rateCard:uploadedRateCard}:{})});
async function post(url,data){
  const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const json=await response.json();if(!response.ok)throw new Error(json.error||'Request failed');return json.result;
}
$('copyPrompt').addEventListener('click',async()=>{
  try{
    if(!$('notes').value.trim())throw new Error('Type or paste the customer notes first.');
    await navigator.clipboard.writeText(buildPrompt($('notes').value));
    status('aiStatus','Copied. Paste it into your AI assistant, then paste its answer in the box below.','ok');
  }catch(err){status('aiStatus',err.message,'error');}
});
$('fillForm').addEventListener('click',()=>{
  try{
    const r=parseAssistantAnswer($('aiAnswer').value);
    $('project').value=r.project??'';
    $('area').value=r.area===null?'':String(r.area);
    // Only an explicit yes ticks a box. "No" and "unknown" stay unticked, and unknowns are listed for a person to confirm.
    for(const key of ['demolition','plumbing','electrical'])$(key).checked=r[key]===true;
    lastEstimate=null;$('download').disabled=true;$('quote').replaceChildren();
    const unknown=[r.project===null&&'project',r.area===null&&'area',...['demolition','plumbing','electrical'].filter(k=>r[k]===null)].filter(Boolean);
    const parts=['Form filled. Check every field before you calculate.'];
    if(unknown.length)parts.push(`Not stated in the notes (left blank or unticked): ${unknown.join(', ')}.`);
    if(r.missingInformation.length)parts.push(`Ask the customer: ${r.missingInformation.join(' • ')}`);
    if(r.flags.length)parts.push(`Instructions found in the notes and ignored: ${r.flags.join(' • ')}`);
    status('aiStatus',parts.join(' '),r.flags.length?'error':'ok');
  }catch(err){status('aiStatus',err.message,'error');}
});
$('estimate').addEventListener('click',async()=>{
  try{
    const quote=await post('/api/estimate',scope());
    lastEstimate={quote,scope:scope(),customer:$('name').value,source:intakeSource,notes:$('notes').value};
    renderQuote(quote);$('download').disabled=false;
    status('estimateStatus','Preliminary estimate calculated. Human review still required.','ok');
  }catch(err){status('estimateStatus',err.message,'error');}
});
function renderQuote(q){
  const container=$('quote');container.replaceChildren();
  const table=document.createElement('table');
  for(const line of q.lines){
    const tr=document.createElement('tr');const label=document.createElement('td');const amount=document.createElement('td');
    label.textContent=line.label;amount.textContent=money(line.amount);tr.append(label,amount);table.append(tr);
  }
  const total=document.createElement('div');total.className='total';
  const label=document.createElement('span');label.textContent='Preliminary total';
  const value=document.createElement('strong');value.textContent=money(q.total);total.append(label,value);
  const warning=document.createElement('div');warning.className='warning';
  warning.textContent='Training only. Approval enforcement is unfinished until the guardrail exercise.';
  container.append(table,total,warning);
}
function money(num){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(num);}
$('download').addEventListener('click',()=>{
  if(!lastEstimate)return;
  const blob=new Blob([JSON.stringify({...lastEstimate,notice:'PRELIMINARY — HUMAN REVIEW REQUIRED'},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='draft-renovation-estimate.json';a.click();URL.revokeObjectURL(url);
});
