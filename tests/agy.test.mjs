import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {compile,files} from '../scripts/agy/contract.mjs'
import {validate} from '../scripts/stickman/validate.mjs'
function fixture(style='B9'){
 const read=n=>JSON.parse(fs.readFileSync('exports/AGY-Preproduction-v2/'+style+'/'+n+'.json'))
 const b=read('storyboard')
 validate(b,read('asset-manifest'))
 return [b,Object.fromEntries(files.map(n=>[n,read(n)]))]
}
for(const style of ['B9','B15'])test('AGY '+style+' dari SRT ke jadwal aktual',()=>{
 const [b,data]=fixture(style)
 const test=compile(b,data)
 const real=compile(b,data,{1:[0,.5,1,1.4,2.1,2.8,3.7],2:[5,5.6,6,6.8,7,8.5]})
 assert.equal(test.scenes[0].trigger,2.1)
 assert.equal(real.effects[0].at,1.4)
 assert.equal(real.captions.map(c=>c.text).join(' '),b.cues.map(c=>c.text).join(' '))
 assert.equal(test.estimated,true);assert.equal(real.estimated,false)
})
for(const [n,change] of Object.entries({
 'file hilang':d=>delete d.characters,
 'salah gaya':d=>d.director.style='B15',
 'kode':d=>d.director.exec='script',
 'program suara':d=>d['audio-plan'].effects[0].sound='../../bad',
 'target hilang':d=>d['animation-timeline'][0].events[0].target='absent',
 'tumpang tindih pena':d=>d['stroke-plan'][0].strokes[1].at=.1,
 'drag saat menulis':d=>d['animation-timeline'][1].events[0].at=3.5,
 'aktor salah':d=>d['scene-layout'][0].objects[1].actor='other',
 'koordinat negatif':d=>d['scene-layout'][0].objects[0].at[1]=-25,
 'kamera berlebihan':d=>d['camera-plan'][0].zoom=3,
 'fps tidak cocok':d=>d['render-config'].fps=24,
 'duplikat objek':d=>d['scene-layout'][0].objects[1].id='gold'
}))test('AGY v2 menolak '+n,()=>{
 const [b,d]=fixture();change(d);assert.throws(()=>compile(b,d))
})
