import { MAPS } from './mapData'
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)] }
export function generateScenarioQuestion(mapId, mode){
  const map = MAPS.find(m=>m.id===mapId)
  const scenarioTypes = mode==='Search & Destroy' ? ['bombPlant','enemyPush','retake'] : mode==='Hardpoint' ? ['hillControl','spawnFlip','rotations'] : ['objectiveHold','spawnFlip']
  const scenario = pick(scenarioTypes)
  const mySpawn = pick(map.spawnZones)
  const enemy = pick(map.spawnZones.filter(z=>z.id!==mySpawn.id))
  let text=''; let correct=[]
  if(scenario==='bombPlant'){
    text = `Enemy planted at **${enemy.name}**. Your squad was last at **${mySpawn.name}**. Where will you most likely respawn?`
    correct = map.spawnZones.filter(z=>z.id!==enemy.id).slice(0,2).map(z=>z.name)
  } else if(scenario==='enemyPush'){
    text = `Enemy pushing through **${enemy.name}** and has mid. Your team died near **${mySpawn.name}**. Which spawn is safest?`
    correct = map.spawnZones.filter(z=>z.id!==enemy.id).slice(-2).map(z=>z.name)
  } else if(scenario==='retake'){
    text = `You need to retake **${enemy.name}**; team wiped near **${mySpawn.name}**. Fastest retake spawn?`
    correct = [mySpawn.name]
  } else {
    text = `Opponent holds objective at **${enemy.name}**. Your team died near **${mySpawn.name}**. Which spawn allows fastest regroup?`
    correct = [map.spawnZones[Math.floor(map.spawnZones.length/2)].name]
  }
  const opts = new Set(); correct.forEach(c=>opts.add(c))
  while(opts.size<4) opts.add(pick(map.spawnZones).name)
  const options = Array.from(opts).sort(()=>Math.random()-0.5)
  return { id: Math.random().toString(36).slice(2,9), mapId, mode, scenario, text, options, correct: correct[0] }
}
export function generateQuestionBank(mapId, mode, n=20){
  const arr=[]; for(let i=0;i<n;i++) arr.push(generateScenarioQuestion(mapId,mode))
  return arr
}
