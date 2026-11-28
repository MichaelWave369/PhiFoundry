import test from 'node:test';import assert from 'node:assert/strict';import {publicPacket,exportPacket} from '../src/portfolio.js';
const draft={name:'Sample',field:'Repair',goal:'Build a prototype',skills:' soldering, testing ',path:'practical',category:'hardware',evidence:'',need:'Tools',privateNotes:'secret'};
test('allowlisted fields only, private notes excluded',()=>{const p=publicPacket({...draft,extra:'secret'});assert.ok(!JSON.stringify(p).includes('secret'));assert.deepEqual(p.builder.skills,['soldering','testing']);assert.equal(p.publication,'not-published')});
test('emerging builder needs no evidence or repo',()=>assert.equal(publicPacket(draft).evidence.verification,'unverified'));
test('explicit consent required',()=>assert.throws(()=>exportPacket(draft,false)));
test('approved export round trips',()=>assert.deepEqual(JSON.parse(exportPacket(draft,true)),publicPacket(draft)));
for(const [key,value] of [['name',' '],['field',''],['goal',''],['path','invalid'],['category','invalid']])test('rejects invalid '+key,()=>assert.throws(()=>publicPacket({...draft,[key]:value})));
test('bounds text and skills',()=>{const p=publicPacket({...draft,name:'a'.repeat(200),skills:Array(20).fill('s').join(',')});assert.equal(p.builder.displayName.length,80);assert.equal(p.builder.skills.length,12)});
