import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {attachDirector} from '../scripts/stickman.mjs'
const pilot='tests/fixtures/pilot'
function fixture(t){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'director-'))
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
 for(const n of ['input','work'])fs.mkdirSync(path.join(dir,n))
 for(const n of ['asset-manifest.json','storyboard.json'])fs.copyFileSync(path.join(pilot,'input',n),path.join(dir,'input',n))
 const get=n=>JSON.parse(fs.readFileSync(path.join(pilot,'work',n+'.json')))
 const plan=get('storyboard'),starts=get('word-starts')
 plan.cues=get('audio-plan').cues
 plan.audit=get('report')
 for(const c of plan.cues)c.starts=starts[c.id]
 return {dir,plan}
}
test('Pilot B1 uses 12 recorded word cues including multiword triggers',t=>{
 const {dir,plan}=fixture(t)
 attachDirector(dir,plan)
 const {anchors,safe,caption}=plan.director
 assert.equal(Object.keys(anchors).length,12)
 assert.equal(anchors['4-naik'],14.614)
 assert.equal(anchors['8-dua kubu'],24.924)
 assert.ok(caption.max_width<=safe.w)
 assert.equal(plan.avatarSeconds,0)
})
test('Mismatched narrator is rejected',t=>{
 const {dir,plan}=fixture(t)
 plan.audit.voiceId='other'
 assert.throws(()=>attachDirector(dir,plan),/suara/)
})
test('Assets must resolve back to the right scene',t=>{
 const {dir,plan}=fixture(t)
 const target=path.join(dir,'input','asset-manifest.json')
 const manifest=JSON.parse(fs.readFileSync(target))
 manifest.assets[0].reusedInScenes=[]
 fs.writeFileSync(target,JSON.stringify(manifest))
 assert.throws(()=>attachDirector(dir,plan),/bg-cream/)
})