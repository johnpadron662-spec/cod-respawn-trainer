import React, {useEffect, useRef} from 'react'
export default function HeatmapOverlay({points=[], width=600, height=600}){
  const ref = useRef()
  useEffect(()=>{
    const c = ref.current; if(!c) return; const ctx = c.getContext('2d'); ctx.clearRect(0,0,width,height);
    points.forEach(p=>{
      const px = (p.x/1000)*width, py=(p.y/1000)*height
      const grad = ctx.createRadialGradient(px,py,0,px,py,40);
      grad.addColorStop(0,'rgba(255,0,0,0.6)'); grad.addColorStop(1,'rgba(255,0,0,0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(px,py,40,0,Math.PI*2); ctx.fill();
    })
  },[points])
  return <canvas ref={ref} width={width} height={height} style={{display:'block',borderRadius:8}} />
}
