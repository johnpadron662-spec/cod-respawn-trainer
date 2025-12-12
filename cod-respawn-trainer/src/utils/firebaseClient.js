import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc, query, where, getDocs } from 'firebase/firestore'
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}
const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export async function saveRun(run){
  try{
    const col = collection(db,'runs')
    const docRef = await addDoc(col, run)
    return docRef.id
  }catch(e){ console.error('saveRun',e); throw e }
}
export async function fetchRunsForMap(mapId){
  const col = collection(db,'runs')
  const q = query(col, where('mapId','==',mapId))
  const snap = await getDocs(q)
  return snap.docs.map(d=>({id:d.id,...d.data()}))
}
