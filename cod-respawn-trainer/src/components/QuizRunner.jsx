import React, {useState} from 'react'
import QuestionCard from './QuestionCard'
import MapViewer from './MapViewer'
import { saveRun } from '../utils/firebaseClient'
export default function QuizRunner({map, mode, questionBank, onFinish, userId}){
  const [index,setIndex]=useState(0)
  const [score,setScore]=useState(0)
  const [answers,setAnswers]=useState([])
  async function handleAnswer(qid, choice){
    const q = questionBank.find(x=>x.id===qid)
    const correct = q.correct === choice
    if(correct) setScore(s=>s+1)
    const coords = {x: Math.floor(Math.random()*1000), y: Math.floor(Math.random()*1000)}
    setAnswers(a=>[...a,{questionId:qid,chosen:choice,correct,coordinates:coords}])
    if(index+1 < questionBank.length) setIndex(i=>i+1)
    else {
      const run = {mapId:map.id,mode,userId,timestamp:Date.now(),answers}
      try{ await saveRun(run) }catch(e){ console.warn('Failed to save run',e) }
      onFinish({score, total: questionBank.length, answers})
    }
  }
  return (
    <div>
      <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
        <div style={{flex:1,minWidth:300}}>
          <MapViewer map={map} />
        </div>
        <div style={{flex:1,minWidth:320}}>
          <QuestionCard question={questionBank[index]} onAnswer={handleAnswer} />
          <div style={{marginTop:12}}>Progress: {index+1}/{questionBank.length} • Score: {score}</div>
        </div>
      </div>
    </div>
  )
}
