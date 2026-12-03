// Fixed-format CSV import for the classroom. This is an intentionally SMALL
// adapter—not a general-purpose Excel reader or construction estimating engine.
const KEYS=['bathroom','kitchen','demolition','plumbing','electrical'];
const UNITS={bathroom:'sqft',kitchen:'sqft',demolition:'fixed',plumbing:'fixed',electrical:'fixed'};

function csvRows(text){
  if(typeof text!=='string' || text.length>100000)throw new Error('CSV must be text below 100 KB.');
  const result=[];let row=[];let cell='';let quoted=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(ch==='"'){
      if(quoted && text[i+1]==='"'){cell+='"';i++;}else if(!quoted && cell.trim()!==''){throw new Error('Invalid CSV quoting.');}else{quoted=!quoted;}
    }else if(ch===',' && !quoted){row.push(cell.trim());cell='';}
    else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cell.trim());if(row.some(v=>v!==''))result.push(row);row=[];cell='';}
    else{cell+=ch;}
  }
  if(quoted)throw new Error('Unclosed quote in CSV.');
  row.push(cell.trim());if(row.some(v=>v!==''))result.push(row);
  return result;
}
export function parseRateCardCsv(text){
  if(typeof text==='string' && text.split(/\r?\n/)[0].includes(';') && !text.split(/\r?\n/)[0].includes(','))throw new Error('This file uses semicolons. Save it as "CSV (comma delimited)" and try again.');
  // Spreadsheets often add empty columns on the right; ignore them.
  const rows=csvRows(text).map(r=>{while(r.length>4&&r[r.length-1]==='')r=r.slice(0,-1);return r;});
  if(rows.length!==6)throw new Error(`Expected a header row plus exactly five service rows, but found ${rows.length} rows. Keep only the five rows from the template: bathroom, kitchen, demolition, plumbing, electrical.`);
  const header=rows.shift().map(s=>s.replace(/^\uFEFF/,'').trim().toLowerCase());
  if(header.join(',')!=='key,label,unit,rate')throw new Error(`The first row must be exactly: key,label,unit,rate (found: ${header.join(',')}). Check for extra columns or a title row above the table.`);
  const card={};
  for(const cells of rows){
    if(cells.length!==4)throw new Error('Each row must have four columns.');
    const [rawKey,label,rawUnit,rawMoney]=cells;
    const key=rawKey.toLowerCase(),unit=rawUnit.toLowerCase();
    // Allow $ and thousands commas that spreadsheets add ("$2,500"); 3+ decimals are still rejected.
    const rawRate=rawMoney.replace(/^\$\s*/,'').replace(/,(?=\d{3}\b)/g,'');
    if(!KEYS.includes(key)||card[key])throw new Error(`Unknown or duplicate key "${rawKey}". Keys must be bathroom, kitchen, demolition, plumbing, electrical, each once.`);
    if(unit!==UNITS[key])throw new Error(`The unit for ${key} must be ${UNITS[key]} (found "${rawUnit}").`);
    if(!label || label.length>120)throw new Error(`Invalid label for ${key}.`);
    if(!/^(?:\d+)(?:\.\d{1,2})?$/.test(rawRate))throw new Error(`Rate for ${key} must be a positive number with at most 2 decimals (found "${rawMoney}").`);
    const rate=Number(rawRate);if(!Number.isFinite(rate)||rate>1000000)throw new Error(`Rate for ${key} is out of range.`);
    card[key]={label,unit,rate};
  }
  if(KEYS.some(k=>!card[k]))throw new Error('Rate card is missing a service key.');
  return card;
}
