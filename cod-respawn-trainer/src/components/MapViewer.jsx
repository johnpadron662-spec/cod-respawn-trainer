import React from 'react'
export default function MapViewer({map, width=600, height=600, showZones=true}){
  const viewSize = 1000
  return (
    <div style={{position:'relative',width:'100%',maxWidth:width,background:'#000'}} className='card'>
      <img src={map.image} alt={map.name} style={{width:'100%',display:'block'}} />
      <svg viewBox={`0 0 ${viewSize} ${viewSize}`} style={{position:'absolute',left:0,top:0,width:'100%',height:'100%'}}>
        {showZones && map.spawnZones.map(z=> (
          <g key={z.id}>
            <rect x={z.x} y={z.y} width={z.w} height={z.h} fill="rgba(0,0,0,0)" stroke="rgba(255,255,255,0.25)" />
            <text x={z.x+8} y={z.y+18} fontSize={28} fill="#fff">{z.name}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
