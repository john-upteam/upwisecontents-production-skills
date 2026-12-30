import fs from 'node:fs'
import path from 'node:path'
const defaults=[
 ...[process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA].filter(Boolean).map(d=>path.join(d,'Google/Chrome/Application/chrome.exe')),
 '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'
]
export const browserExecutable=process.env.REEL_CHROME||defaults.find(p=>fs.existsSync(p))
if(!browserExecutable||!fs.existsSync(browserExecutable))throw Error('Pasang Chrome atau isi REEL_CHROME dengan path executable.')
