import {chromium} from '@playwright/test';import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{const page=await browser.newPage();const response=await page.goto('http://localhost:8787/');const h=await response.allHeaders();assert.equal(h['x-content-type-options'],'nosniff');assert.equal(h['x-frame-options'],'DENY');assert.ok(h['content-security-policy'].includes("frame-ancestors 'none'"));assert.equal(h['x-powered-by'],undefined);
const post=(body,origin='http://localhost:8787',contentType='application/json')=>page.request.post('http://localhost:8787/api/inquiry',{headers:{origin,'content-type':contentType},data:body});
assert.equal((await post('{}','https://foreign.example')).status(),403);assert.equal((await post('{}',undefined,'text/plain')).status(),415);assert.equal((await post('x'.repeat(16001))).status(),413);
assert.equal((await post(JSON.stringify({name:'Test User',company:'Example',email:'test@example.com',interest:'Sponsored series',message:'A valid inquiry for security verification.'}))).status(),503);
console.log('PASS: Workers security headers, origin protection, media validation, size limit and disabled delivery.');}finally{await browser.close()}
