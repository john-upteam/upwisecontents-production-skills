import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sync} from '../scripts/update.mjs'

function fixture(opts={}){
  const calls=[]
  let head='old',pending=false
  const run=(cmd,...args)=>{
    calls.push(cmd)
    switch(cmd){
      case 'rev-parse':return args[0]==='HEAD'?head:args[0]==='--show-prefix'?'':opts.latest||'new'
      case 'branch':return opts.branch||'main'
      case 'remote':return opts.origin||'https://github.com/john-upteam/upwisecontents-production-skills.git'
      case 'fetch':if(opts.offline)throw Error('offline');return ''
      case 'status':return opts.dirty?' M README.md':''
      case 'merge-base':if(opts.diverged)throw Error('diverged');return ''
      case 'diff':return opts.media?'contents/private.wav':''
      case 'merge':
        assert.ok(pending)
        assert.deepEqual(args,['--ff-only','--no-autostash','--no-overwrite-ignore','new'])
        head='new'
        return ''
      default:throw Error(cmd)
    }
  }
  return {calls,check:()=>sync(run,()=>{pending=true})}
}
test('Setiap ZIP mengecek main meski tidak ada perubahan',()=>{
  const f=fixture({latest:'old'})
  f.check();f.check()
  assert.equal(f.calls.filter(c=>c==='fetch').length,2)
  assert.ok(!f.calls.includes('merge'))
})
test('Pembaruan hanya fast-forward dan menandai validasi',()=>{
  assert.deepEqual(fixture().check(),{before:'old',latest:'new'})
})
for(const [key,value] of Object.entries({origin:'https://example.org',branch:'other',offline:true,dirty:true,diverged:true,media:true})){
  test('Tahan impor tanpa merge untuk '+key,()=>{
    const f=fixture({[key]:value})
    assert.throws(f.check)
    assert.ok(!f.calls.includes('merge'))
  })
}
