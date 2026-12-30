import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {validate} from '../scripts/stickman/validate.mjs'
import {alignWords} from '../scripts/stickman/mix.mjs'
import catalog from '../config/stickman/catalog.json' with {type:'json'}
const sample=name=>JSON.parse(fs.readFileSync('exports/AGY-Stickman-v1/contoh/'+name+'.json'))
test('All declared actions and actors used, independent of pilot order',()=>{
 const b=sample('storyboard'),m=sample('asset-manifest')
 assert.equal(validate(b,m),true)
 assert.deepEqual(new Set(b.scenes.map(s=>s.actions[0].componentId)),new Set(catalog.animations.filter(a=>!a.since).map(a=>a.id)))
 assert.deepEqual(new Set(b.scenes.flatMap(s=>s.visibleCharacters)),new Set(catalog.characters.map(c=>c.alias)))
 const changed=structuredClone(b)
 changed.scenes=changed.scenes.slice(0,2);changed.cues=changed.cues.slice(0,2);changed.duration=6
 assert.equal(validate(changed,m),true)
})
for(const [name,change] of Object.entries({
 'invalid voice':b=>b.voiceId='wrong',
 'unimplemented action':b=>b.scenes[0].actions[0].componentId='ST999',
 'mismatched actor':b=>b.scenes[0].actions[0].character='other',
 'missing graph values':b=>b.scenes[3].actions[0].values=[],
 'mismatched finance component':b=>b.scenes[3].financialComponent.id='20',
 'negative bar':b=>b.scenes[7].actions[0].values[2]=-1,
 'overlapping scene':b=>b.scenes[3].start-=0.1,
 'unavailable trigger':b=>b.scenes[3].actions[0].triggerWord='unknown',
 'single-person debate':b=>b.scenes[9].visibleCharacters.pop(),
 'incorrect label count':b=>b.scenes[9].actions[0].labels.pop(),
 'unresolved refs':b=>b.scenes[1].assetRefs.push('unknown')
}))test('Reject '+name,()=>{const b=sample('storyboard');change(b);assert.throws(()=>validate(b,sample('asset-manifest')))})
test('Word alignment follows recording tempo',()=>{
 const cues=[{id:1,text:'Mulai hari-ini.',start:3,end:5,sourceStart:1,tempo:1.25}]
 const words=['Mulai','hari','ini'].map((text,i)=>({text,start_time:1+i*.5}))
 assert.deepEqual(alignWords(cues,words),{1:[3,3.4]})
 assert.throws(()=>alignWords(cues,words.slice(0,2)))
})
