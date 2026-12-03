import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateEstimate} from '../src/pricing.js';

const card=(over={})=>({
  bathroom:{label:'Bath',unit:'sqft',rate:100},kitchen:{label:'Kitchen',unit:'sqft',rate:110},
  demolition:{label:'Demo',unit:'fixed',rate:400},plumbing:{label:'Plumbing',unit:'fixed',rate:500},electrical:{label:'Electrical',unit:'fixed',rate:300},...over});

test('calculates classroom example',()=>{
  assert.equal(calculateEstimate({project:'bathroom',area:100,demolition:true,plumbing:true}).total,21200);
});
test('scope change example: kitchen 175 sq ft with electrical',()=>{
  assert.equal(calculateEstimate({project:'kitchen',area:175,electrical:true}).total,28075);
});
test('supports uploaded rates without editing calculator',()=>{
  assert.equal(calculateEstimate({project:'bathroom',area:100,demolition:true,rateCard:card()}).total,10400);
});
test('rejects negative rates even when the rate card is otherwise complete',()=>{
  assert.throws(()=>calculateEstimate({project:'bathroom',area:100,rateCard:card({bathroom:{label:'Bad',unit:'sqft',rate:-1}})}),/Invalid rate for bathroom/);
});
test('rejects an incomplete rate card',()=>{
  assert.throws(()=>calculateEstimate({project:'bathroom',area:100,rateCard:{bathroom:{label:'Bad',unit:'sqft',rate:5}}}),/exactly the five/);
});
test('rejects invalid area and project',()=>{
  for(const area of [0,-5,2001,'abc',null])assert.throws(()=>calculateEstimate({project:'bathroom',area}),/valid project area/);
  assert.throws(()=>calculateEstimate({project:'roofing',area:100}),/supported project/);
});
test('ignores any discount sent to the server: there is no discount feature',()=>{
  assert.equal(calculateEstimate({project:'bathroom',area:100,discount:90}).total,17500);
});
