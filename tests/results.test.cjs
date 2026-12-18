const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const source=fs.readFileSync(require('path').join(__dirname,'../netlify/functions/results.js'),'utf8');
async function run({blobs=null,bin=null,explicit=false,alias=false,rejectedToken=false}={}){
 const env={JSONBIN_BIN_ID:'test-bin',JSONBIN_API_KEY:'test-only'};
 if(explicit){env[alias?'BLOBS_SITE_ID':'SITE_ID']='test-site';env[alias?'BLOBS_TOKEN':'NETLIFY_AUTH_TOKEN']='test-only';}
 const m={exports:{}};let storeArgs,connected=false;
 vm.runInNewContext(source,{exports:m.exports,module:m,process:{env},require:n=>{assert.equal(n,'@netlify/blobs');return{connectLambda:event=>{assert(event.blobs);connected=true;},getStore:args=>{assert(connected);storeArgs=args;return{get:async()=>{if(rejectedToken&&args.token)throw Error("401");return blobs;}}}}},fetch:async url=>({ok:!!bin&&url.includes('jsonbin.io'),json:async()=>({record:bin})}),console,Date});
 const result=await m.exports.handler({httpMethod:'GET',blobs:'test-context'});return{status:result.statusCode,body:JSON.parse(result.body),storeArgs};
}
const archive={registrations:[{fullName:'Runner',phone:'test',distance:'42.195',gender:'Male'}],bibs:{'test|runner':{number:1054}},finishes:{'test|runner':{status:'finished',time:'2:25:01'}},updatedAt:'2026-09-27'};
test('empty Blobs cannot hide existing JSONBin results',async()=>{const r=await run({blobs:{registrations:[]},bin:archive,explicit:true});assert.equal(r.status,200);assert.equal(r.body.count,1);assert.equal(r.body.rows[0].time,'2:25:01');assert.equal(r.body.rows[0].bib,'1054');});
test('configured Blobs alias credentials and primary archive remain supported',async()=>{const r=await run({blobs:archive,bin:{registrations:[]},explicit:true,alias:true});assert.equal(r.body.count,1);assert.equal(r.storeArgs.siteID,'test-site');});
test('automatic context does not take precedence over configured JSONBin',async()=>{const r=await run({blobs:{registrations:[]},bin:archive});assert.equal(r.body.count,1);});
test('unavailable archives return failure instead of pretending there are no results',async()=>{const r=await run();assert.equal(r.status,503);assert.equal(r.body.ok,false);});

test('invalid explicit token can fall back to invocation credentials',async()=>{const r=await run({blobs:archive,explicit:true,rejectedToken:true});assert.equal(r.body.count,1);assert.equal(r.storeArgs.token,undefined);});
