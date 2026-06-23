"use client";

import { useMemo, useState } from "react";
import { Check } from "@phosphor-icons/react/dist/csr/Check";
import { CaretLeft } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRight } from "@phosphor-icons/react/dist/csr/CaretRight";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";

type Activity = { id:string; name:string; note:string; price:number };
const activities:Activity[] = [
  {id:"game",name:"Private game drives",note:"Samburu National Reserve",price:180},
  {id:"ololokwe",name:"Climb Mt. Ololokwe",note:"Guided sunrise ascent",price:240},
  {id:"reteti",name:"Reteti Elephant Sanctuary",note:"Community-led conservation",price:160},
  {id:"culture",name:"Cultural village",note:"Stories, craft & connection",price:95},
  {id:"buffalo",name:"Buffalo Springs",note:"Pools, wildlife & picnic",price:140},
  {id:"bush",name:"Bush breakfast & dinner",note:"Private wilderness dining",price:190},
  {id:"sun",name:"Private sundowners",note:"Drinks at golden hour",price:110},
  {id:"camp",name:"Luxury fly camping",note:"Fully hosted under canvas",price:360},
  {id:"stars",name:"Guided stargazing",note:"Stories beneath dark skies",price:75},
];
const baseDaily = 430;

export function PackageBuilder(){
  const [selected,setSelected]=useState<string[]>(["game","reteti","sun"]);
  const [board,setBoard]=useState("Half board");
  const [start,setStart]=useState<number|null>(8); const [end,setEnd]=useState<number|null>(12);
  const unavailable=[3,4,17,18,24];
  const toggle=(id:string)=>setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
  const pickDay=(day:number)=>{ if(unavailable.includes(day))return; if(start===null||end!==null||day<start){setStart(day);setEnd(null)}else setEnd(day) };
  const nights=start&&end?Math.max(end-start,1):0;
  const total=useMemo(()=>{const acts=activities.filter(a=>selected.includes(a.id)).reduce((n,a)=>n+a.price,0);const boardAdd=board==="Full board"?85:board==="Bed & breakfast"?0:45;return (nights||1)*(baseDaily+boardAdd)+acts},[selected,board,nights]);
  return <section className="section builder-section" id="builder"><div className="builder-head"><div><p className="eyebrow light">Made for you</p><h2>Build your<br/><em>own journey.</em></h2></div><span className="step-counter">Your safari, your rhythm.</span></div><div className="builder"><div>
    <div className="builder-panel"><h3>01. Choose your experiences</h3><div className="option-grid">{activities.map(a=><button type="button" className={`option ${selected.includes(a.id)?"selected":""}`} key={a.id} onClick={()=>toggle(a.id)}><span className="check">{selected.includes(a.id)&&<Check weight="bold"/>}</span><span><strong>{a.name}</strong><span>{a.note} · +${a.price}</span></span></button>)}</div></div>
    <div className="builder-panel" style={{marginTop:48}}><h3>02. Choose your stay</h3><div className="board-options">{["Bed & breakfast","Half board","Full board"].map(b=><button type="button" key={b} className={board===b?"selected":""} onClick={()=>setBoard(b)}>{b}</button>)}</div></div>
    <div className="builder-panel"><h3>03. When will you wander?</h3><div className="calendar-head"><button aria-label="Previous month"><CaretLeft/></button><strong>September 2026</strong><button aria-label="Next month"><CaretRight/></button></div><div className="calendar">{["M","T","W","T","F","S","S"].map((d,i)=><div className="day label" key={d+i}>{d}</div>)}{Array.from({length:2}).map((_,i)=><div key={`e${i}`}/>)}{Array.from({length:30},(_,i)=>i+1).map(day=>{const inRange=!!(start&&end&&day>start&&day<end);return <button type="button" aria-label={`September ${day}`} key={day} onClick={()=>pickDay(day)} disabled={unavailable.includes(day)} className={`day ${unavailable.includes(day)?"unavailable":""} ${day===start||day===end?"selected":""} ${inRange?"in-range":""}`}>{day}</button>})}</div><p className="builder-note">Dates shown are illustrative. Struck-through dates are unavailable. Select an arrival date, then a departure date.</p></div>
  </div><aside><div className="summary"><p className="eyebrow light">Your journey</p><h3>Samburu, your way</h3><div className="summary-row"><span>Dates</span><strong>{start&&end?`${start}–${end} Sep`:"Choose dates"}</strong></div><div className="summary-row"><span>Duration</span><strong>{nights?`${nights} nights`:"—"}</strong></div><div className="summary-row"><span>Stay</span><strong>{board}</strong></div><div className="summary-row"><span>Experiences</span><strong>{selected.length}</strong></div><div className="summary-row"><span>Includes</span><strong>4×4, room, guide</strong></div><div className="summary-total"><span>Estimated from</span><strong>${total.toLocaleString()}</strong></div><a href="/contact" className="button">Enquire about this journey <ArrowUpRight size={15}/></a><small>No payment required · Final quote is personalised</small></div></aside></div></section>
}
