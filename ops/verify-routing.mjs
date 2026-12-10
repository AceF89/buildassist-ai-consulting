import assert from 'node:assert/strict';
import worker from './worker.mjs';
let calls=[];globalThis.fetch=async(input,init)=>{calls.push({input,init});return new Response('fixture',{status:200})};
let request=new Request('https://buildassistai.com/?private=must-not-leave',{headers:{Cookie:'synthetic=private',Authorization:'Bearer synthetic'}});
let response=await worker.fetch(request);assert.equal(calls[0].input,'https://acef89.github.io/buildassist-ai-consulting/index.html');assert.equal(Object.keys(calls[0].init.headers).join(','),'Accept');assert.equal(response.headers.get('X-BuildAssist-Site'),'consulting-github-pages-v1');
for(const path of ['/pay/invoice/synthetic','/auth/callback','/admin/login','/privacy','/_next/static/app.js','/assets/app-logo.svg']){calls=[];request=new Request('https://buildassistai.com'+path);await worker.fetch(request);assert.equal(calls.length,1);assert.equal(calls[0].input,request)}
calls=[];request=new Request('https://buildassistai.com/',{method:'POST',body:'synthetic'});await worker.fetch(request);assert.equal(calls[0].input,request);
calls=[];globalThis.fetch=async(input,init)=>{calls.push({input,init});return new Response('fixture',{status:typeof input==='string'?503:200})};request=new Request('https://buildassistai.com/');response=await worker.fetch(request);assert.equal(calls[1].input,request);assert.equal(response.status,200);
console.log('PASS: anonymous marketing fetch, query stripping, app/auth/payment/admin/legal passthrough, POST passthrough, origin fallback.');
