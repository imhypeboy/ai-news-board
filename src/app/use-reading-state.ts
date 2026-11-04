'use client';
import { useEffect, useRef, useState } from 'react';
import { beginVisit, parseReadingState, READING_KEY, toggleRead, type ReadingState } from '../lib/reading-state.ts';

export function useReadingState(ids:string[]){
  const [state,setState]=useState<ReadingState|null>(null);
  const ref=useRef<ReadingState|null>(null);
  const initialized=useRef<string|null>(null);
  const storageKey=useRef(READING_KEY);
  const [newIds,setNewIds]=useState<string[]>([]);
  const [previousVisit,setPreviousVisit]=useState<string|null>(null);
  const [persistent,setPersistent]=useState(true);
  const key=ids.join('|');
  useEffect(()=>{
    storageKey.current=window.location.pathname.startsWith('/dev-preview')?READING_KEY+':dev':READING_KEY;
    // React Strict Mode may rehearse this effect; do not advance the visit twice.
    if(initialized.current!==key){
      initialized.current=key;
      let raw:string|null=null;
      try{raw=window.localStorage.getItem(storageKey.current);}catch{setPersistent(false);}
      const visit=beginVisit(parseReadingState(raw),key?key.split('|'):[],new Date().toISOString());
      ref.current=visit.state;setState(visit.state);setNewIds(visit.newIds);setPreviousVisit(visit.previousVisit);
      try{window.localStorage.setItem(storageKey.current,JSON.stringify(visit.state));}catch{setPersistent(false);}
    }
    const sync=(event:StorageEvent)=>{
      if(event.key!==storageKey.current)return;
      const next=parseReadingState(event.newValue);
      if(next&&ref.current){const currentIds=new Set(ref.current.knownIds);const updated={...ref.current,readIds:next.readIds.filter(id=>currentIds.has(id))};ref.current=updated;setState(updated);}
    };
    window.addEventListener('storage',sync);
    return ()=>window.removeEventListener('storage',sync);
  },[key]);
  function toggle(id:string){
    if(!ref.current)return;
    const next=toggleRead(ref.current,id);ref.current=next;setState(next);
    try{
      // An older open tab may have a different dataset. Preserve the latest visit snapshot.
      const latest=parseReadingState(window.localStorage.getItem(storageKey.current))??next;
      if(latest.knownIds.includes(id)){
        const readIds=new Set(latest.readIds);
        if(next.readIds.includes(id))readIds.add(id);else readIds.delete(id);
        window.localStorage.setItem(storageKey.current,JSON.stringify({...latest,readIds:[...readIds]}));
      }
    }catch{setPersistent(false);}
  }
  return {ready:state!==null,newIds:new Set(newIds),readIds:new Set(state?.readIds??[]),previousVisit,persistent,toggle};
}
