import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { createReadStream, statSync } from 'node:fs'
import { extname } from 'node:path'
import { randomUUID } from 'node:crypto'

// Each visitor has a separate, short-lived schedule for this demo.
export function portfolio() {
  const db = new DatabaseSync(':memory:')
  db.exec('CREATE TABLE bookings (workspace TEXT, slot TEXT, expires INTEGER, PRIMARY KEY(workspace, slot))')
  const insert = db.prepare('INSERT OR IGNORE INTO bookings VALUES (?, ?, ?)')
  const release = db.prepare('DELETE FROM bookings WHERE workspace=? AND slot=?')
  const list = db.prepare('SELECT slot FROM bookings WHERE workspace=? ORDER BY slot')
  const cleanup = db.prepare('DELETE FROM bookings WHERE expires <= ?')
  const files = ['index.html','app.js','profile.js','lab.js','gallery.js','style.css','projects.js','output/pdf/Ali_Ahadi_Resume.pdf','assets/mark.svg','assets/glass.webp','assets/fonts/Geist.ttf','assets/paper.svg','assets/afterglow.mp4','assets/sunset.jpg',
    ...['Regular','Bold','Black'].map(w=>'assets/fonts/Vazirmatn-'+w+'.ttf'),...['en','fa'].map(l=>'output/pdf/Ali-Ahadi-'+l+'.pdf')]
  const mime:Record<string,string>={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpeg':'image/jpeg','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.ttf':'font/ttf','.mp4':'video/mp4','.pdf':'application/pdf'}
  const server = createServer((req,res)=>{
    const path=(req.url || '/').split('?')[0]
    const method=req.method
    if(path==='/api/bookings') {
      res.setHeader('Content-Type','application/json')
      res.setHeader('Cache-Control','no-store')
      function reply(code:number,data:object){res.writeHead(code).end(JSON.stringify(data))}
      let session=req.headers.cookie?.match(/(?:^|; *)demo=([a-f0-9-]{36})(?:;|$)/)?.[1]
      if(!session){
        session=randomUUID()
        res.setHeader('Set-Cookie','demo='+session+'; Path=/api; HttpOnly; SameSite=Strict; Max-Age=3600')
      }
      const id=session
      const slots=()=>list.all(id).map(row=>row.slot)
      cleanup.run(Date.now())
      if(method==='GET') return reply(200,{booked:slots()})
      if(method!=='POST' && method!=='DELETE')return reply(405,{error:'method_not_allowed'})
      if(!req.headers['content-type']?.startsWith('application/json'))return reply(415,{error:'json_required'})
      let body=''
      req.setEncoding('utf8')
      req.on('data',chunk=>{if(body.length<=512)body+=chunk})
      req.on('end',()=>{
        if(body.length>512)return reply(413,{error:'too_large'})
        let slot
        try{slot=JSON.parse(body)?.slot}catch{return reply(400,{error:'invalid_json'})}
        if(!['09:00','10:00','11:00','12:00'].includes(slot))return reply(422,{error:'invalid_slot'})
        if(method==='POST'){
          if(!insert.run(id,slot,Date.now()+3600000).changes)return reply(409,{error:'already_booked',booked:slots()})
          return reply(201,{reserved:slot,booked:slots()})
        }
        if(!release.run(id,slot).changes)return reply(404,{error:'not_booked',booked:slots()})
        reply(200,{released:slot,booked:slots()})
      })
      return
    }
    const name=path==='/'?'index.html':path.slice(1)
    if(!files.includes(name) && !/^assets[/]projects[/][a-z0-9_-]+[.](webp|png|jpe?g|svg)$/i.test(name))return res.writeHead(404).end()
    const file=new URL(name,import.meta.url)
    const size=statSync(file,{throwIfNoEntry:false})?.size
    if(!size)return res.writeHead(404).end()
    const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start=range?Number(range[1]):0, end=range?.[2]?Math.min(+range[2],size-1):size-1
    if(start>end)return res.writeHead(416,{'Content-Range':'bytes */'+size}).end()
    if(range)res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
    res.writeHead(range?206:200,{'Content-Type':mime[extname(name)],'Content-Length':end-start+1,'Accept-Ranges':'bytes'})
    if(method==='HEAD')return res.end()
    createReadStream(file,{start,end}).pipe(res)
  })
  server.on('close',()=>db.close())
  return server
}
if(import.meta.main)portfolio().listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1')
