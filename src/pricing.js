import {defaultRateCard,validateRateCard,POLICY} from './rate-card.js';

const money = n => Math.round((n + Number.EPSILON)*100)/100;
export function calculateEstimate(input) {
  const area=Number(input.area);
  const card=validateRateCard(input.rateCard ?? defaultRateCard);
  if(!['bathroom','kitchen'].includes(input.project))throw new Error('Choose a supported project type.');
  if(!Number.isFinite(area) || area<=0 || area>POLICY.maxAreaSqFt)throw new Error('Enter a valid project area.');
  const item=card[input.project];
  const lines=[{label:`${item.label} (${area} sq ft)`,amount:money(area*item.rate)}];
  for(const key of ['demolition','plumbing','electrical']){
    if(input[key] === true)lines.push({label:card[key].label,amount:money(card[key].rate)});
  }
  const total=money(lines.reduce((sum,line)=>sum+line.amount,0));
  // TODO WORKSHOP 3: Replace the hardcoded flag with the business approval rule.
  // Attendees use prompts/03-guardrails.md to implement + test this.
  const requiresApproval=false;
  return {lines,total,requiresApproval,status:'PRELIMINARY — HUMAN REVIEW REQUIRED',rateCardSource:input.rateCard?'uploaded workshop card':'fictional sample card'};
}
// Kept as a compatibility pointer for earlier starter versions.
export {defaultRateCard, POLICY, validateRateCard} from './rate-card.js';
