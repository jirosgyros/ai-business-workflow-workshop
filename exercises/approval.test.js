import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateEstimate} from '../src/pricing.js';

test('WORKSHOP EXERCISE: a quote over the self-approval limit requires manager approval',()=>{
  const big=calculateEstimate({project:'kitchen',area:250});            // 38,750, over the $35,000 limit
  assert.equal(big.requiresApproval,true);
});
