import React, {useState} from 'react'
import { MAPS } from './utils/mapData'
import { generateQuestionBank } from './utils/questionGenerator'
import QuizRunner from './components/QuizRunner'
import AdminPanel from './components/AdminPanel'
import MapViewer from './components/MapViewer'

export default function App(){
  const [mapId,setMapId]=useState(MAPS[0].id)
  const [mode,setMode]=useState(MAPS[0].modes[0])
  const [questionBank,setQuestionBank]=useState([])
  const [stage,setStage]=useState('select')
  const selected = MAPS.find(m=>m.id===mapId)

  function start(){ const bank = generateQuestionBank(mapId,mode,20); setQuestionBank(bank); setStage('quiz') }
  return (
    <div className='container'>
      <h1>CDL Respawn Trainer — Black Ops 7</h1>
      {stage==='select' && (
        <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
          <div style={{flex:1,minWidth:320}}>
            <div className='card'>
              <h3>Select Map</h3>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                {MAPS.map(m=> <button key={m.id} onClick={()=>{setMapId(m.id); setMode(m.modes[0])}} style={{padding:8}}>{m.name}</button>)}
              </div>
              <div style={{marginTop:8}}>
                <label>Mode</label>
                <select value={mode} onChange={e=>setMode(e.target.value)}>
                  {selected.modes.map(md=> <option key={md}>{md}</option>)}
                </select>
              </div>
              <div style={{marginTop:10}}>
                <button onClick={start}>Start Quiz</button>
                <button onClick={()=>setStage('admin')}>Admin</button>
              </div>
            </div>
          </div>

          <div style={{flex:1,minWidth:320}}>
            <div className='card'>
              <h3>Map Preview</h3>
              <MapViewer map={selected} />
            </div>
          </div>
        </div>
      )}

      {stage==='quiz' && (
        <QuizRunner map={selected} mode={mode} questionBank={questionBank} onFinish={()=>setStage('select')} userId={'anon'} />
      )}

      {stage==='admin' && (
        <AdminPanel mapId={mapId} mode={mode} />
      )}

    </div>
  )
}
