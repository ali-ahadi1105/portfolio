import {test} from 'node:test'
import assert from 'node:assert/strict'
import {portfolio} from '../server.ts'
import {once} from 'node:events'

test('demo reservations are atomic, isolated, validated and reversible',async t=>{
  const app=portfolio().listen(0,'127.0.0.1')
  t.after(()=>app.close())
  await once(app,'listening')
  const url='http://127.0.0.1:'+app.address().port+'/api/bookings'
  const first=await fetch(url)
  const cookie=first.headers.get('set-cookie').split(';')[0]
  const send=(method='POST',slot='10:00')=>fetch(url,{method,headers:{cookie,'Content-Type':'application/json'},body:JSON.stringify({slot})})
  assert.equal((await send('POST','13:00')).status,422)
  const results=await Promise.all([send(),send(),send()])
  assert.deepEqual(results.map(r=>r.status).sort(),[201,409,409])
  assert.deepEqual(await (await fetch(url,{headers:{cookie}})).json(),{booked:['10:00']})
  assert.deepEqual(await (await fetch(url)).json(),{booked:[]})
  assert.equal((await send('DELETE')).status,200)
  assert.equal((await send('DELETE')).status,404)
})
