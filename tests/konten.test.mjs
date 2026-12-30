import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {setup} from '../scripts/konten.mjs'
import {avatarClips} from '../scripts/finance.mjs'
import {prepareAudio} from '../scripts/audio.mjs'
import {execFileSync} from 'node:child_process'

test('Satu VO mengikuti SRT dan tiga potongan avatar identik dengan master',t=>{
  const {root}=fixture(t)
  const dir=path.join(root,'single')
  fs.mkdirSync(path.join(dir,'input/assets'),{recursive:true})
  fs.mkdirSync(path.join(dir,'work'))
  const cues=['Cek','BI-Rate','Lagi'].map((text,i)=>({id:i+1,start:i,end:i+.8,text}))
  const plan={duration:2.8,durationInFrames:84,cues,scenes:cues.map(c=>({...c,isAvatar:true,from:c.start*30,durationInFrames:24}))}
  const run=()=>prepareAudio(dir,plan,'test')
  const file=f=>path.join(dir,'work',f)
  assert.deepEqual(run().missing,['input/assets/vo-master.wav','input/vo-timing.json'])
  assert.equal(fs.readFileSync(file('vo-script.txt'),'utf8'),'Cek\nBI-Rate\nLagi')
  execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:duration=3:sample_rate=48000',path.join(dir,'input/assets/vo-master.wav')])
  const timing=words=>fs.writeFileSync(path.join(dir,'input/vo-timing.json'),JSON.stringify({original_words:words.map(([text,start_time,end_time])=>({text,start_time,end_time}))}))
  timing([['Salah',0,.5]])
  assert.throws(run,/kata VO/)
  timing([['Cek',.1,.6],['BI',1,1.4],['Rate',1.4,2],['Lagi',2.2,2.7]])
  const read=f=>execFileSync('ffmpeg',['-v','error','-i',f,'-f','s16le','pipe:1'])
  const master=read(run().master)
  assert.equal(master.length,268800)
  assert.ok(!master.subarray(76800,96000).some(Boolean))
  for(const [i,name] of ['pembuka','tengah','penutup'].entries()){
    const clip=read(file('avatar-audio/'+name+'.wav'))
    assert.ok(clip.some(Boolean))
    assert.deepEqual(clip,master.subarray(i*96000,i*96000+76800))
  }
  assert.throws(run,/sudah ada/)
})

test('Tiga klip avatar terpisah dan versi dua klip tetap sesuai',()=>{
  const plan={durationInFrames:2250,scenes:[0,1050,2100].map(from=>({from,durationInFrames:150,isAvatar:true}))}
  assert.deepEqual(avatarClips(plan).map(s=>s.clip),['pembuka.mp4','tengah.mp4','penutup.mp4'])
  plan.scenes[1].isAvatar=false
  assert.deepEqual(avatarClips(plan).map(s=>s.clip),['pembuka.mp4','penutup.mp4'])
})

test('Master hanya dibuat dari audio lengkap, menjaga jeda SRT dan tidak menimpa',t=>{
  const {root}=fixture(t)
  const dir=path.join(root,'audio-test')
  const assets=path.join(dir,'input/assets')
  fs.mkdirSync(assets,{recursive:true})
  fs.mkdirSync(path.join(dir,'work'))
  const plan={duration:1,scenes:[],cues:[{id:1,start:0,end:.25},{id:2,start:.5,end:1}]}
  const run=()=>prepareAudio(dir,plan,'test')
  assert.equal(run().missing.length,2)
  const first=path.join(assets,'vo-01.wav')
  execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:duration=0.25:sample_rate=48000',first])
  fs.copyFileSync(first,path.join(assets,'vo-02.wav'))
  plan.cues[0].end=.1
  assert.throws(run,/melebihi slot/)
  plan.cues[0].end=.25
  const pcm=execFileSync('ffmpeg',['-v','error','-i',run().master,'-f','s16le','pipe:1'])
  assert.equal(pcm.length,96000)
  assert.ok(pcm.subarray(0,24000).some(Boolean))
  assert.ok(!pcm.subarray(24000,48000).some(Boolean))
  assert.deepEqual(pcm.subarray(0,24000),pcm.subarray(48000,72000))
  assert.throws(run,/sudah ada/)
})

test('Storyboard bernomor membaca Timecode, batas avatar dan durasi 60 detik',t=>{
  const {root,md,vo,loc}=fixture(t)
  fs.writeFileSync(md,`# Desember
* **Target Durasi:** 60 detik
* **Alokasi Avatar / Talking-Head:** **12 detik total**
## 3. Storyboard & Visual Mapping
| Timecode | Durasi | Layer Visual | Naskah VO | Arahan Visual & SFX |
| :--- | :---: | :--- | :--- | :--- |
| **00:00 – 00:05** | 5s | Avatar | A | Judul |
| **00:05 – 00:53** | 48s | B-roll | B | Pasar |
| **00:53 – 01:00** | 7s | Avatar | C | Komentar |`)
  fs.writeFileSync(vo,'1\n00:00:00,000 --> 00:01:00,000\nA B C\n')
  setup(root,'harga',md,vo)
  const p=JSON.parse(fs.readFileSync(loc('harga')+'/work/storyboard.json'))
  assert.equal(p.avatarLimit,12)
  assert.equal(p.avatarSeconds,12)
  assert.equal(p.durationInFrames,1800)
  assert.equal(p.cues.length,1)
})

function fixture(t){
  fs.mkdirSync('tests/media',{recursive:true})
  const root=fs.mkdtempSync('tests/media/konten-')
  t.after(()=>fs.rmSync(root,{recursive:true}))
  fs.mkdirSync(root+'/config')
  fs.writeFileSync(root+'/config/remotion-assets.json','{"version":1,"components":{}}')
  const md=root+'/brief.md',vo=root+'/vo.txt'
  fs.writeFileSync(md,`# Contoh
**Target Durasi VO:** 50 detik
## Alokasi Talking-Head / Avatar (Maks. 12s)
## Narasi (Skrip VO)
Halo [jeda singkat] dunia
## Mapping Visual Remotion (HTML/SVG Components)
Palet #123456
| Scene / Time | Mode Visual | Script Beat | Asset ID & Name | Format | Suggested On-Screen Text | Animation Hint |
| --- | --- | --- | --- | --- | --- | --- |
| 01 (0–6s) | Avatar | Salam | 03 Grafik | SVG | Halo | Geser |
| 02 (6–50s) | B-Roll | Isi | 19 Judul | HTML | Dunia | Naik |
## Caption Instagram
Halo dunia`)
  fs.writeFileSync(vo,'\uFEFF1\r\n00:00:00,000 --> 00:00:06,250\r\nHalo\r\n\r\n2\r\n00:00:06,300 --> 00:00:49,900\r\ndunia')
  return {root,md,vo,loc:id=>path.join(root,'contents',id)}
}

test('Brief otomatis memetakan katalog, memeriksa VO, saldo dan media tanpa mengubah input',t=>{
  const {root,md,vo,loc}=fixture(t)
  fs.copyFileSync('config/remotion-assets.json',root+'/config/remotion-assets.json')
  assert.equal(Object.keys(JSON.parse(fs.readFileSync(root+'/config/remotion-assets.json')).components).length,50)
  fs.copyFileSync('contoh/brief.md',md)
  fs.writeFileSync(vo,'1\n00:00:00,000 --> 00:00:06,000\n'+('kata '.repeat(14))+'\n\n2\n00:00:54,000 --> 00:01:00,000\nPenutup')
  const info=setup(root,'demo',md,vo)
  assert.equal(info.catatan.filter(v=>v.includes('Media belum')).length,5)
  assert.match(info.validasi[0],/14 kata/)
  fs.writeFileSync(loc('demo')+'/input/credits.json','{"before":20,"after":15}')
  for(let n=2;n<=6;n++)fs.writeFileSync(loc('demo')+'/input/assets/broll-scene-0'+n+'.png','test')
  assert.equal(setup(root,'demo').kredit.balanceChange,5)
  const p=JSON.parse(fs.readFileSync(loc('demo')+'/work/storyboard.json'))
  assert.equal(p.layers.length,12)
  assert.equal(p.layers[0].props.title,'Diskon atau kebutuhan?')
  assert.equal(p.layers.at(-1).props.buttonText,'Tulis di komentar')
  assert.deepEqual(p.warnings,[])
})
test('Input dan hasil akhir tetap terpisah setelah validasi ulang',t=>{
  const {root,md,vo,loc}=fixture(t)
  setup(root,'a')
  for(const id of ['a','b'])setup(root,id,md,vo)
  fs.writeFileSync(loc('a')+'/output/final_video.mp4','hasil uji')
  const mapping={version:1,components:{'03':{format:'SVG',component:'Grafik',props:{warna:'biru'}}}}
  fs.writeFileSync(loc('a')+'/input/mapping.json',JSON.stringify(mapping))
  const a=setup(root,'a')
  assert.deepEqual(a.belumDipetakan,['19'])
  assert.deepEqual(setup(root,'b').belumDipetakan,['03','19'])
  assert.equal(a.catatan.length,1)
  const plan=JSON.parse(fs.readFileSync(loc('a')+'/work/storyboard.json'))
  assert.equal(plan.durationInFrames,1500)
  assert.equal(plan.sections['Caption Instagram'],'Halo dunia')
  assert.equal(plan.scenes[0].assetId,'03')
  assert.equal(plan.scenes[0].props.warna,'biru')
  assert.deepEqual(plan.scenes[1].cueIds,[1,2])
  assert.equal(fs.readFileSync(loc('a')+'/output/final_video.mp4','utf8'),'hasil uji')
  assert(!fs.existsSync(loc('b')+'/output/final_video.mp4'))
  assert(fs.readFileSync(vo).equals(fs.readFileSync(loc('a')+'/input/vo.srt')))
  fs.appendFileSync(md,' revisi')
  assert.throws(()=>setup(root,'a',md,vo),/Input berbeda/)
})
test('Tolak ID berbahaya, waktu tumpang tindih, celah adegan dan avatar berlebih',t=>{
  const {root,md,vo}=fixture(t)
  assert.throws(()=>setup(root,'../x'),/ID unik/)
  const original=fs.readFileSync(md,'utf8')
  fs.writeFileSync(md,original.replace('6–50s','7–50s'))
  assert.throws(()=>setup(root,'a',md,vo),/Urutan/)
  fs.writeFileSync(md,original.replace('12s','5s'))
  assert.throws(()=>setup(root,'a',md,vo),/avatar/)
  fs.writeFileSync(md,original)
  fs.writeFileSync(vo,fs.readFileSync(vo,'utf8').replace('06,300','05,000'))
  assert.throws(()=>setup(root,'a',md,vo),/segmen VO/)
})
test('Timeline tanpa ID mempertahankan arahan dan menandai perbedaan VO',t=>{
  const {root,md,vo,loc}=fixture(t)
  const brief=`# Reels
* **Target Durasi:** 50 detik
* **Alokasi Talking-Head / Avatar:** 6 detik total
## Timeline & Mapping Visual
| Waktu | Durasi | Layer Utama | Skrip VO | Arahan Visual & Remotion |
| :--- | :--- | :--- | :--- | :--- |
| **00:00–00:06** | 6s | Avatar | "Halo" | Judul |
| **00:06–00:50** | 44s | B-Roll | "Semua" | Paket |`
  fs.writeFileSync(md,brief)
  const result=setup(root,'baru',md,vo)
  const plan=JSON.parse(fs.readFileSync(loc('baru')+'/work/storyboard.json'))
  assert.equal(plan.avatarLimit,6)
  assert.equal(plan.scenes[1].assetId,null)
  assert.equal(plan.scenes[1].animation,'Paket')
  assert.ok(result.catatan.some(s=>s.includes('narasi berbeda')))
  const mapping={version:1,components:{'20':{component:'Asset20QuoteCallout',format:'HTML',props:{text:'Halo'}}},
    layers:[{assetId:'20',start:0,end:6},{assetId:'20',start:6,end:50}]}
  const saveMapping=()=>fs.writeFileSync(loc('baru')+'/input/mapping.json',JSON.stringify(mapping))
  saveMapping()
  assert.ok(setup(root,'baru').catatan.some(s=>s.includes('narasi berbeda')))
  const mapped=JSON.parse(fs.readFileSync(loc('baru')+'/work/storyboard.json'))
  assert.equal(mapped.layers[1].from,180)
  assert.equal(mapped.layers[1].durationInFrames,1320)
  assert.equal(mapped.scenes[0].props.text,'Halo')
  mapping.layers[1].end=51
  saveMapping()
  assert.throws(()=>setup(root,'baru'),/Waktu layer/)
  fs.writeFileSync(md,brief.replace('44s','42s'))
  assert.throws(()=>setup(root,'lain',md,vo),/Durasi berbeda/)
})
