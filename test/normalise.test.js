import test from "node:test";
import assert from "node:assert/strict";
import worker, {normaliseResult,parseJson} from "../src/index.js";

const sample="Please reply by 10 December 2026 and include the signed form.";

test("parses plain JSON",()=>assert.deepEqual(parseJson('{"summary":"ok"}'),{summary:"ok"}));
test("parses fenced JSON",()=>assert.deepEqual(parseJson('```json\n{"summary":"ok"}\n```'),{summary:"ok"}));
test("rejects malformed JSON",()=>assert.throws(()=>parseJson("not json")));
test("keeps exact evidence",()=>{const r=normaliseResult({actions:[{title:"Reply",evidence:"reply by 10 December 2026",priority:"high"}]},sample);assert.equal(r.actions[0].evidence,"reply by 10 December 2026")});
test("removes unsupported evidence and flags it",()=>{const r=normaliseResult({actions:[{title:"Pay",evidence:"Pay 500 euros"}]},sample);assert.equal(r.actions[0].evidence,"");assert.match(r.uncertainties[0],/verifiable exact quotation/)});
test("limits action count and defaults invalid urgency/priority",()=>{const r=normaliseResult({urgency:"extreme",actions:Array.from({length:15},()=>({title:"x",priority:"urgent"}))},sample);assert.equal(r.urgency,"unclear");assert.equal(r.actions.length,10);assert.equal(r.actions[0].priority,"medium")});
test("drops unsupported date evidence",()=>{const r=normaliseResult({deadlines:[{date:"2030-01-01",evidence:"tomorrow"}]},sample);assert.equal(r.deadlines[0].evidence,"")});
test("health endpoint reports configured AI binding",async()=>{const r=await worker.fetch(new Request("https://clearstep.test/api/health"),{AI:{run:async()=>({})}});assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true,aiConfigured:true})});
test("health endpoint reports missing AI binding",async()=>{const r=await worker.fetch(new Request("https://clearstep.test/api/health"),{});assert.deepEqual(await r.json(),{ok:true,aiConfigured:false})});
test("rejects malformed request JSON",async()=>{const r=await worker.fetch(new Request("https://clearstep.test/api/analyze",{method:"POST",body:"{"}),{AI:{run:async()=>({})}});assert.equal(r.status,400)});
test("rejects too-short input",async()=>{const r=await worker.fetch(new Request("https://clearstep.test/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:"short"})}),{AI:{run:async()=>({})}});assert.equal(r.status,400)});
test("rejects oversized input before calling AI",async()=>{let called=false;const r=await worker.fetch(new Request("https://clearstep.test/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:"x".repeat(20001)})}),{AI:{run:async()=>{called=true;return {}}}});assert.equal(r.status,413);assert.equal(called,false)});
test("reports missing AI binding",async()=>{const r=await worker.fetch(new Request("https://clearstep.test/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:sample})}),{});assert.equal(r.status,503)});
test("returns parsed and evidence-checked model output",async()=>{const ai={run:async()=>({response:JSON.stringify({summary:"Reply is requested.",document_type:"Letter",urgency:"medium",actions:[{title:"Reply",why:"A reply is requested.",due_date:null,priority:"high",evidence:"reply by 10 December 2026"}],deadlines:[],amounts:[],uncertainties:[],limitations:[]})})};const r=await worker.fetch(new Request("https://clearstep.test/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:sample})}),{AI:ai});assert.equal(r.status,200);const d=await r.json();assert.equal(d.actions[0].evidence,"reply by 10 December 2026")});
test("returns controlled error when model fails",async()=>{const r=await worker.fetch(new Request("https://clearstep.test/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:sample})}),{AI:{run:async()=>{throw new Error("model offline")}}});assert.equal(r.status,502);assert.match((await r.json()).error,/Analysis failed/)});
