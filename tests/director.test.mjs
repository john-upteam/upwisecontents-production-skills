import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {guides,route,select} from '../scripts/stickman/director.mjs'
import {patterns,baseline} from '../scripts/stickman/upstream.mjs'
import {validate} from '../scripts/stickman/validate.mjs'
const read=name=>JSON.parse(fs.readFileSync('exports/AGY-Stickman-v1.1.0/contoh/'+name+'.json'))
const book=read('storyboard'),manifest=read('asset-manifest')
test('AGY lama dan aturan input',()=>{
  assert.equal(select(book),null)
  for(const style of ['A0','A11','B16','../../x','',1,['B1']])assert.throws(()=>validate({...book,director:{style}},manifest))
  assert.throws(()=>select({...book,director:{style:'A1',cmd:'run'}}))
  assert.throws(()=>select({...book,duration:121},'B12'))
  assert.equal(select({...book,director:{style:'A1'}},'B15'),'B15')
  assert.ok(patterns.includes('!*.mp3')&&patterns.includes('!*.mp4'))
  assert.equal(Object.keys(guides).length,25)
})
for(const style of Object.keys(guides))test('AGY ke '+style,()=>{
  const b={...book,director:{style}}
  assert.ok(validate(b,manifest))
  const plan=route({sha:baseline,styles:{[style]:{name:style,visual:'example'}}},b,select(b))
  assert.equal(plan.engine,style[0]==='A'?'model':'code')
  assert.equal(plan.shots.length,6)
  assert.deepEqual(plan.shots.flatMap(s=>s.lines),book.cues.map(c=>c.text))
  assert.ok(plan.shots[0].direction.includes('tumpukan'))
  assert.equal(plan.style,style)
  assert.equal(plan.ratio,'9:16')
  assert.equal(plan.spoken,style!=='B12')
})
