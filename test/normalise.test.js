import test from "node:test";
import assert from "node:assert/strict";
import {normaliseResult,parseJson} from "../src/index.js";
test("parses plain JSON",()=>assert.deepEqual(parseJson('{"summary":"ok"}'),{summary:"ok"}));
test("keeps exact evidence",()=>{const s="Reply by 10 December 2026.";const r=normaliseResult({actions:[{title:"Reply",evidence:s,priority:"high"}]},s);assert.equal(r.actions[0].evidence,s)});
test("removes unsupported evidence and flags it",()=>{const r=normaliseResult({actions:[{title:"Pay",evidence:"Pay 500 euros"}]},"No payment is mentioned.");assert.equal(r.actions[0].evidence,"");assert.match(r.uncertainties[0],/verifiable exact quotation/)});
test("defaults invalid urgency",()=>assert.equal(normaliseResult({urgency:"extreme"},"Some sufficiently long source text." ).urgency,"unclear"));
