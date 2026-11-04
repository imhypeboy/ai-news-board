export interface ReadingState {
  version:1;
  visitedAt:string;
  knownIds:string[];
  readIds:string[];
}
export const READING_KEY='ai-index:reading:v1';
const validId=(id:unknown):id is string=>typeof id==='string'&&/^[a-z]+-[a-z0-9-]{1,90}$/.test(id);
const uniqueIds=(ids:unknown[])=>[...new Set(ids.filter(validId))].slice(0,1000);

export function parseReadingState(raw:string|null):ReadingState|null {
  if(!raw)return null;
  try{
    const value=JSON.parse(raw) as Partial<ReadingState>;
    if(value?.version!==1||typeof value.visitedAt!=='string'||!Number.isFinite(Date.parse(value.visitedAt))||!Array.isArray(value.knownIds)||!Array.isArray(value.readIds))return null;
    return {version:1,visitedAt:value.visitedAt,knownIds:uniqueIds(value.knownIds),readIds:uniqueIds(value.readIds)};
  }catch{return null;}
}

export function beginVisit(previous:ReadingState|null,ids:string[],now:string){
  const currentIds=uniqueIds(ids);const current=new Set(currentIds);
  const known=new Set(previous?.knownIds??currentIds);
  return {
    newIds:currentIds.filter(id=>!known.has(id)),
    previousVisit:previous?.visitedAt??null,
    state:{version:1 as const,visitedAt:now,knownIds:currentIds,readIds:(previous?.readIds??[]).filter(id=>current.has(id))}
  };
}
export function toggleRead(state:ReadingState,id:string):ReadingState {
  if(!state.knownIds.includes(id))return state;
  const read=new Set(state.readIds);
  if(read.has(id))read.delete(id);else read.add(id);
  return {...state,readIds:[...read]};
}
