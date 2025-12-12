import React, {useState} from 'react'
import { generateQuestionBank } from '../utils/questionGenerator'
export default function AdminPanel({mapId,mode,onExport}){
  const [bank,setBank]=useState([])
  function gen(){ setBank(generateQuestionBank(mapId,mode,36)) }
  function exportJSON(){ const blob=new Blob([JSON.stringify(bank,null,2)],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='questionbank.json'; a.click(); URL.revokeObjectURL(url); }
  return (
    <div className='card'>
      <h3>Admin</h3>
      <div style={{display:'flex',gap:8}}>
        <button onClick={gen}>Generate 36</button>
        <button onClick={exportJSON}>Export JSON</button>
      </div>
      <div style={{marginTop:10}}>{bank.slice(0,6).map(q=> <div key={q.id} className='card' style={{marginTop:6}} dangerouslySetInnerHTML={{__html:q.text}}></div>)}</div>
    </div>
  )
}
