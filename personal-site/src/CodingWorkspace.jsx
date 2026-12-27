import React, {useState} from "react";
import {Code2, Play, RotateCcw} from "lucide-react";

const starter = "walk_m < 1000";
const checks = [850, 1000, 1001];

// Evaluate only the single comparison shown in the editor. Never execute visitor code.
function checkRule(code) {
  const match = /^walk_m\s*(<=|>=|==|!=|>|<)\s*(\d{1,5})$/.exec(code.trim());
  if (!match) return null;
  const limit = Number(match[2]);
  const compare = {
    "<": m=>m<limit, "<=": m=>m<=limit, ">": m=>m>limit,
    ">=": m=>m>=limit, "==": m=>m===limit, "!=": m=>m!==limit,
  }[match[1]];
  return checks.map(m=>({metres:m, expected:m<=1000, actual:compare(m)}));
}

export default function CodingWorkspace() {
  const [allow,setAllow]=useState(true);
  const [draft,setDraft]=useState(starter);
  const [results,setResults]=useState(undefined);
  const [review,setReview]=useState(false);
  const [answer,setAnswer]=useState("");
  const passed=results?.filter(row=>row.actual===row.expected).length;
  const complete=passed===checks.length;

  function edit(code){
    setDraft(code);
    setResults(undefined);
    setAnswer("");
  }
  function reset(){
    edit(starter);
    setReview(false);
  }

  return <section id="example" className="coding-demo" aria-labelledby="coding-title">
    <h3 id="coding-title">Review a coding agent’s first draft</h3>
    <p>This demo recreates one decision from the shuttle task. Choose who reviews the code, edit the rule and run the checks. The draft and distances are illustrative, and the agent replies are scripted.</p>
    <div className="coding-desk">
      <div className="coding-bar">
        <span><Code2 size={17} aria-hidden="true"/> Shuttle service</span>
        <button type="button" onClick={reset}><RotateCcw size={14}/> Reset</button>
      </div>
      <div className="coding-brief">
        <b>TASK.md</b>
        <p>Employees will walk up to 1 km to a stop. An employee exactly 1 km away cannot see the stop. What should change?</p>
      </div>
      <div className="coding-condition" role="group" aria-label="Subagent access">
        {[true,false].map(flag=><button key={String(flag)} type="button" aria-pressed={allow===flag}
          onClick={()=>{setAllow(flag);setReview(false)}}>{flag?"Subagents allowed":"Subagents blocked"}</button>)}
      </div>
      <div className="coding-editor">
        <label htmlFor="walk-rule">app/stops.py <span>· Edit the return expression</span></label>
        <code><span>def</span> can_walk(walk_m):</code>
        <div>
          <code><span>return</span></code>
          <input id="walk-rule" value={draft} onChange={e=>edit(e.target.value)} spellCheck="false"
            autoCorrect="off" autoComplete="off" autoCapitalize="none" maxLength={40}
            onKeyDown={e=>{if(e.key==="Enter")setResults(checkRule(draft))}}/>
        </div>
      </div>
      <div className="coding-actions">
        <button type="button" onClick={()=>setResults(checkRule(draft))}><Play size={14}/> Run checks</button>
        <button type="button" onClick={()=>setReview(true)}>{allow?"Ask a subagent to review":"Ask the main agent to review"}</button>
      </div>
      {review&&<div className="coding-feedback" role="status">
        <b>{allow?"Subagent review":"Main agent review"}</b>
        {allow?" · The main agent sent the rule to a second agent for review.":" · Delegation is blocked. The same agent reviews its own draft."}
        <p>“Up to” includes the boundary. Check whether the function accepts 1,000 m and rejects 1,001 m.</p>
        <button type="button" onClick={()=>edit("walk_m <= 1000")}>Apply suggested fix</button>
      </div>}
      <div className="coding-checks" role="status">
        {results===undefined ? "Run the checks to compare your code with the task." :
          results===null ? "Use walk_m, a comparison operator and an integer in metres. For example: walk_m < 1000." :
          <>
            <b>{passed} / {checks.length} checks passed</b>
            <table>
              <thead><tr><th>Walk</th><th>Expected</th><th>Your code</th></tr></thead>
              <tbody>{results.map(({metres,expected,actual})=>
                <tr key={metres}><th>{metres} m</th><td>{expected?"Allow":"Skip"}</td>
                  <td className={actual===expected?"":"failed"}>{actual?"Allow":"Skip"}{actual!==expected?" · Fail":""}</td></tr>)}</tbody>
            </table>
          </>}
      </div>
      {complete&&<div className="coding-review">
        <b>Code review · Agent off</b>
        <p>Another stop is 1,001 m away, but its bus ride is ten minutes faster. Can this function choose that stop?</p>
        <div>{["Yes","No"].map(v=><button type="button" key={v} onClick={()=>setAnswer(v)} aria-pressed={answer===v}>{v}</button>)}</div>
        {answer&&<p role="status">{answer==="No"?"Correct. ":"Look at the input again. "}The function checks walking distance alone. A shorter ride cannot override the 1 km limit.</p>}
      </div>}
    </div>
    <small>Only comparisons with <code>walk_m</code> are supported here. The checks run in your browser. The study used a full workspace and a separate 27-test suite.</small>
  </section>
}
