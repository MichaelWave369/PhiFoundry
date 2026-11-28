import test from 'node:test';
import assert from 'node:assert/strict';
import {matchNeed,eligible} from '../src/matching.js';
import {builders,offers} from '../src/fixtures.js';
const today='2026-11-27';
const need=builders[0].need,offer=offers[0];
test('compatible offer requires review, never verification',()=>{assert.equal(matchNeed(need,offer,today).state,'review')});
for(const [name,patch] of Object.entries({withdrawn:{withdrawn:true},private:{visibility:'private'},consent:{consent:'withdrawn'},expired:{expires:'2020-01-01'},category:{category:'hardware'},unit:{unit:'kit'},capacity:{amount:1},invalid:{amount:NaN},delivery:{mode:'local'}})){test('excludes '+name,()=>assert.equal(matchNeed(need,{...offer,...patch},today).state,'excluded'))}
test('need withdrawal blocks even compatible offer',()=>assert.equal(matchNeed({...need,consent:'withdrawn'},offer,today).state,'excluded'));
test('unknown terms are not confirmed',()=>assert.equal(matchNeed(need,{...offer,terms:''},today).state,'review'));
test('all fixture pathways have a candidate',()=>{for(const b of builders)assert.ok(offers.some(o=>matchNeed(b.need,o,today).state==='review'))});
test('unknown consent fails closed',()=>assert.equal(eligible({...offer,consent:undefined},today),false));
