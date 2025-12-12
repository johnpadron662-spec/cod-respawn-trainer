export const MAPS = [
  {
    id: 'blackheart', name: 'Blackheart', modes: ['Hardpoint','Search & Destroy'],
    image: '/maps/blackheart_tac.png',
    spawnZones: [
      { id:'BH_NW', name:'Back-Left', x:100,y:120,w:250,h:220 },
      { id:'BH_NE', name:'Back-Right', x:700,y:130,w:250,h:220 },
      { id:'BH_CENTER', name:'Mid', x:380,y:380,w:240,h:240 },
      { id:'BH_SW', name:'Front-Left', x:90,y:700,w:240,h:200 },
      { id:'BH_SE', name:'Front-Right', x:680,y:710,w:260,h:200 }
    ]
  },
  {
    id: 'colossus', name: 'Colossus', modes: ['Hardpoint','Search & Destroy','Overload'],
    image: '/maps/colossus_tac.png',
    spawnZones: [
      { id:'CO_UL', name:'Upper-Left', x:80,y:80,w:260,h:240 },
      { id:'CO_UR', name:'Upper-Right', x:640,y:70,w:280,h:240 },
      { id:'CO_MIDDLE', name:'Center', x:360,y:360,w:260,h:260 },
      { id:'CO_LL', name:'Lower-Left', x:100,y:660,w:250,h:230 },
      { id:'CO_LR', name:'Lower-Right', x:650,y:670,w:270,h:230 }
    ]
  },
  {
    id: 'den', name: 'Den', modes: ['Hardpoint','Search & Destroy','Overload'],
    image: '/maps/den_tac.png',
    spawnZones: [
      { id:'DE_TOP', name:'Top', x:320,y:70,w:360,h:210 },
      { id:'DE_BOTTOM', name:'Bottom', x:320,y:660,w:360,h:200 },
      { id:'DE_LEFT', name:'Left Alley', x:40,y:260,w:260,h:360 },
      { id:'DE_RIGHT', name:'Right Alley', x:700,y:260,w:240,h:360 }
    ]
  },
  {
    id: 'exposure', name: 'Exposure', modes: ['Hardpoint','Search & Destroy','Overload'],
    image: '/maps/exposure_tac.png',
    spawnZones: [
      { id:'EX_NORTH', name:'North', x:320,y:40,w:360,h:220 },
      { id:'EX_SOUTH', name:'South', x:320,y:700,w:360,h:200 },
      { id:'EX_WEST', name:'West', x:40,y:300,w:260,h:340 },
      { id:'EX_EAST', name:'East', x:700,y:300,w:260,h:340 }
    ]
  },
  {
    id: 'scar', name: 'Scar', modes: ['Hardpoint','Search & Destroy','Overload'],
    image: '/maps/scar_tac.png',
    spawnZones: [
      { id:'SC_TOPLEFT', name:'Top-Left', x:70,y:70,w:260,h:240 },
      { id:'SC_TOPRIGHT', name:'Top-Right', x:660,y:80,w:250,h:230 },
      { id:'SC_MID', name:'Mid Lane', x:360,y:360,w:260,h:260 },
      { id:'SC_BOTTOMLEFT', name:'Bottom-Left', x:80,y:690,w:240,h:200 },
      { id:'SC_BOTTOMRIGHT', name:'Bottom-Right', x:660,y:700,w:250,h:200 }
    ]
  },
  {
    id: 'raid', name: 'Raid', modes: ['Search & Destroy'],
    image: '/maps/raid_tac.png',
    spawnZones: [
      { id:'RA_LEFT', name:'Left', x:80,y:260,w:260,h:360 },
      { id:'RA_CENTER', name:'Center', x:360,y:360,w:260,h:260 },
      { id:'RA_RIGHT', name:'Right', x:680,y:260,w:240,h:360 }
    ]
  }
]
