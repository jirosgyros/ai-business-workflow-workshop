import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateEstimate} from '../src/pricing.js';

test('WORKSHOP EXERCISE: discounts above 10% require approval',()=>{
  assert.equal(calculateEstimate({project:'bathroom',area:100,discount:35}).requiresApproval,true);
});
