const $=id=>document.getElementById(id);
const sample=`Subject: Request for additional information
Date: 3 December 2026

Dear Alex,

We are reviewing your application. To continue, please send us a copy of your proof of address and the completed declaration form.

Please provide these documents within 14 days of the date of this letter. If we do not receive them, we may be unable to continue processing your application.

You can reply by email or upload the documents through your online account.

If you have already sent these documents, please disregard this request.

Kind regards,
Customer Support Team`;
$("sample").onclick=()=>{$("doc").value=sample;updateCount();$("status").textContent="Synthetic sample loaded."};
$("doc").oninput=updateCount;
$("file").onchange=async e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>100000){$("status").textContent="Choose a text file smaller than 100 KB.";return}$("doc").value=await f.text();updateCount();$("status").textContent=f.name+" loaded."};
function updateCount(){$("count").textContent=$("doc").value.length.toLocaleString()+" / 20,000"}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function quote(v){return v?'<div class="quote"><b>FROM YOUR DOCUMENT</b>“'+esc(v)+'”</div>':'<div class="quote">No exact supporting quotation. Verify manually.</div>'}
$("run").onclick=async()=>{
 const text=$("doc").value.trim();if(text.length<20){$("status").textContent="Paste at least 20 characters.";return}
 const btn=$("run");btn.disabled=true;btn.textContent="Analysing…";$("status").textContent="Checking actions, dates, amounts and uncertainties.";
 try{
  const r=await fetch("/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text})});const d=await r.json();if(!r.ok)throw Error(d.error||"Analysis failed.");
  const acts=(d.actions||[]).map(a=>'<div class="action"><div class="action-title"><span>'+esc(a.title)+'</span><span class="pill '+esc(a.priority)+'">'+esc(a.priority)+'</span></div><p class="why">'+esc(a.why)+' '+(a.due_date?'Possible date: '+esc(a.due_date):'')+'</p>'+quote(a.evidence)+'</div>').join("")||'<p class="summary">No specific action was identified.</p>';
  const section=(label,title,items,fn)=>items?.length?'<section class="result-card"><small>'+label+'</small><h2>'+title+'</h2>'+items.map(fn).join("")+'</section>':'';
  $("results").className="result-stack";
  $("results").innerHTML='<section class="result-card"><div class="row"><div><small>YOUR DOCUMENT</small><h2>'+esc(d.document_type)+'</h2></div><span class="pill '+esc(d.urgency)+'">'+esc(d.urgency)+' urgency</span></div><p class="summary">'+esc(d.summary)+'</p></section><section class="result-card"><small>STEP 02</small><h2>Action checklist</h2>'+acts+'</section>'+
   section("DATES TO NOTICE","Deadlines",d.deadlines,x=>'<p class="mini"><b>'+esc(x.date||"Date unclear")+'</b> — '+esc(x.description)+(x.evidence?quote(x.evidence):'')+'</p>')+
   section("MONEY MENTIONED","Amounts",d.amounts,x=>'<p class="mini"><b>'+esc(x.amount)+'</b> — '+esc(x.description)+(x.evidence?quote(x.evidence):'')+'</p>')+
   section("READ BEFORE ACTING","What needs checking",[...(d.uncertainties||[]),...(d.limitations||[])],x=>'<p class="warning">• '+esc(x)+'</p>')+
   '<p class="privacy">AI can make mistakes. Verify important details with the original document.</p>';
  $("status").textContent="Analysis complete. Verify each quotation and important detail.";
 }catch(e){$("results").className="error";$("results").textContent=e.message+" Check the Worker and Workers AI binding, then try again.";$("status").textContent="Analysis could not be completed."}
 finally{btn.disabled=false;btn.innerHTML='Make it clear <span>→</span>'}
};
