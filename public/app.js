import {parseRateCardCsv} from '/rate-card-csv.js';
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
const scope=()=>({project:$('project').value,area:Number($('area').value),demolition:$('demolition').checked,plumbing:$('plumbing').checked,electrical:$('electrical').checked,discount:Number($('discount').value),...(uploadedRateCard?{rateCard:uploadedRateCard}:{})});
async function post(url,data){
  const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const json=await response.json();if(!response.ok)throw new Error(json.error||'Request failed');return json.result;
}
$('interpret').addEventListener('click',async()=>{
  status('aiStatus','Interpreting notes...');
  try{
    const result=await post('/api/interpret',{notes:$('notes').value,source:intakeSource});
    // TODO WORKSHOP 2: Map only validated project, area, and checkbox fields.
    // Also show missingInformation in the status. Prompt: prompts/02-map-fields.md
    status('aiStatus',`AI result received: ${JSON.stringify(result)}. Now implement field mapping.`, 'ok');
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
