import React,{useState,useEffect} from 'react'
export default function QuestionCard({question,onAnswer}){
  const [picked,setPicked]=useState(null)
  useEffect(()=>setPicked(null),[question.id])
  function choose(opt){ setPicked(opt); onAnswer(question.id,opt) }
  return (
    <div className='card'>
      <div dangerouslySetInnerHTML={{__html: question.text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}} />
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginTop:12}}>
        {question.options.map(o=> (
          <button key={o} onClick={()=>choose(o)} style={{padding:10, borderRadius:8, background:'#0b1220'}}>{o}</button>
        ))}
      </div>
    </div>
  )
}
