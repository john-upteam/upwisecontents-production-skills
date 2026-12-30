import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {validate} from '../scripts/stickman/validate.mjs'
import catalog from '../config/stickman/catalog.json' with {type:'json'}
const read=(name,version='v1.1.0')=>JSON.parse(fs.readFileSync('exports/AGY-Stickman-'+version+'/'+name+'.json'))
const episode=(v)=>[read('contoh/storyboard',v),read('contoh/asset-manifest',v)]
test('Original 20 actions remain compatible and new catalog is identical to AGY export',()=>{
 const legacy=read('catalog','v1')
 assert.deepEqual(catalog.animations.slice(0,20),legacy.animations)
 assert.deepEqual(read('catalog'),catalog)
 assert.equal(catalog.version,'1.1.0')
 assert.equal(catalog.catalogVersion.animations,catalog.version)
 assert.equal(catalog.animations.length,26)
 const [b,m]=episode('v1')
 assert.ok(validate(b,m))
 b.catalogVersion.animations='1.1.0'
 assert.ok(validate(b,m))
 const [shop,manifest]=episode()
 shop.catalogVersion.animations='1.0.0'
 assert.throws(()=>validate(shop,manifest),/versi/)
})
const specs=[['PileUp','19',18],['ScrollShop','28',16],['StressCart','28',16],['SocialFeed','20',18],['FlashSale','28',14],['ImpulseJar','28',12,12]]
for(const [i,[name,financialId,...limits]] of specs.entries()){
 test(name+' checks both boundaries, values, actor count and mapping',()=>{
  const [b,m]=episode(),s=b.scenes[i],a=s.actions[0]
  const id='ST'+(i+21),def=catalog.animations.find(d=>d.id===id)
  assert.equal(a.componentId,id)
  assert.deepEqual([def.name,def.financialId,def.labelLimits,def.actors,def.values],[name,financialId,limits,1,0])
  assert.ok(validate(b,m))
  a.labels=limits.map(n=>'a'.repeat(n))
  assert.ok(validate(b,m))
  for(let j=0;j<limits.length;j++){
   a.labels[j]+='x'
   assert.throws(()=>validate(b,m),/labels/)
   a.labels[j]=a.labels[j].slice(1)
  }
  a.values=[10]
  assert.throws(()=>validate(b,m),/values/)
  a.values=[]
  for(const actor of catalog.characters){
   s.visibleCharacters=[actor.alias]
   a.character=actor.alias
   assert.ok(validate(b,m))
  }
  s.visibleCharacters.push('devlin')
  assert.throws(()=>validate(b,m),/karakter/)
  s.visibleCharacters.pop()
  s.financialComponent.id='25'
  assert.throws(()=>validate(b,m),/finansial/)
 })
}
