import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {buildSync} from 'esbuild'
import {renderToStaticMarkup} from 'react-dom/server'
import {createElement} from 'react'
import {direction,beats} from '../scripts/stickman/direction.mjs'
import {validate} from '../scripts/stickman/validate.mjs'

function episode(version='v1.1.0'){
 const read=k=>JSON.parse(fs.readFileSync('exports/AGY-Stickman-'+version+'/contoh/'+k+'.json'))
 const book=read('storyboard'),manifest=read('asset-manifest')
 book.catalogVersion.animations='1.1.0'
 book.visualDirection={version:1,style:'Stickman Mapper 1.1.0',audio:'none',scenes:book.scenes.map((s,i)=>{
   const a=s.actions[0],component=a.componentId
   return {scene:s.id,component,beat:beats[component]??'none',environment:'office',
     zoom:1.05,transition:i===book.scenes.length-1?'hold':'cut',fx:[{word:a.triggerWord,sound:'tick'}]}
 })}
 return {book,manifest}
}
test('Render all 26 Mapper components with and without visualDirection',async t=>{
 const tmp=fs.mkdtempSync('tests/mapper-'),outfile=tmp+'/Film.cjs'
 t.after(()=>fs.rmSync(tmp,{recursive:true,force:true}))
 buildSync({entryPoints:['scripts/stickman/Film.jsx'],bundle:true,platform:'node',packages:'external',outfile})
 const {MapperFrame}= (await import(pathToFileURL(outfile))).default
 const ids=new Set()
 for(const v of ['v1','v1.1.0']){
   const {book,manifest}=episode(v)
   validate(book,manifest)
   const cues=book.cues.map(c=>({...c,id:c.cueId,starts:c.text.split(' ').map((_,i,a)=>c.start+(c.end-c.start)*i/a.length)}))
   const starts=Object.fromEntries(cues.map(c=>[c.id,c.starts]))
   const visual=direction(book,starts)
   assert.equal(visual.effects.length,book.scenes.length)
   for(const s of book.scenes){
     const a=s.actions[0]
     ids.add(a.componentId)
     a.at=a.timeOffsetSec
     for(const directed of [visual,null]){
       const plan={cues,director:{book,visual:directed,caption:{y:1750,font_size:68},safe:{x:100,w:1000}}}
       for(const fraction of [.1,.65,.97]){
         const clock=s.start+fraction*(s.end-s.start)
         const html=renderToStaticMarkup(createElement(MapperFrame,{clock,plan}))
         assert.match(html,/<svg/)
         assert.doesNotMatch(html,/NaN|Infinity/)
         assert.equal(html.includes('fill="url(#shade)"'),!!directed)
       }
     }
   }
 }
 assert.equal(ids.size,26)
})
test('Trigger words follow the actual voice, coin transition follows adjacent scenes',()=>{
 const {book}=episode()
 const rows=book.visualDirection.scenes
 rows[4].transition='coin'
 const starts=Object.fromEntries(book.cues.map(c=>[c.cueId,c.text.split(' ').map(()=>c.start+.21)]))
 const plan=direction(book,starts)
 assert.equal(plan.scenes[5].incoming,'coin')
 assert.equal(plan.effects[2].at,book.cues[2].start+.21)
 assert.throws(()=>direction(book,{}),/waktu efek/)
 delete book.visualDirection
 assert.equal(direction(book),null)
})
for(const [name,mutate] of Object.entries({
 'duplicate row':d=>d.scenes.push(d.scenes[0]),
 'component mismatch':d=>d.scenes[0].component='ST02',
 'unsafe path':d=>d.audio='../a.mp3',
 'unknown key':d=>d.scenes[1].cmd='anything',
 'missing word':d=>d.scenes[0].fx[0].word='notthere',
 'sound path':d=>d.scenes[0].fx[0].sound='../tick',
 'duplicate trigger':d=>d.scenes[0].fx.push(d.scenes[0].fx[0]),
 'zoom':d=>d.scenes[0].zoom=1.3,
 'wrong beat':d=>d.scenes[0].beat='calendar',
 'orphan transition':d=>d.scenes[2].transition='coin',
 'incompatible version':d=>d.version=2
}))test('Reject '+name,()=>{
 const {book,manifest}=episode()
 mutate(book.visualDirection)
 assert.throws(()=>validate(book,manifest),/visualDirection/)
})
