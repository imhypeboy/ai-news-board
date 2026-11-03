import { describe, it, expect } from 'vitest';
import { collectionAlerts } from './collection-health.ts';
import type { SourceStatus } from './types.ts';
const now='2026-11-04T12:00:00Z';
const good: SourceStatus={ok:true,count:1,lastRun:now,lastSuccess:now,error:null};
describe('collection alerts',()=>{
 it('stays quiet for healthy sources',()=>expect(collectionAlerts({a:good},{a:'A'},now)).toEqual([]));
 it('reports failed and missing sources',()=>expect(collectionAlerts({a:{...good,ok:false}},{a:'A',b:'B'},now).map(a=>a.id)).toEqual(['a','b']));
 it('uses successful collection time even when a recent attempt exists',()=>expect(collectionAlerts({a:{...good,lastSuccess:'2026-11-01T00:00:00Z'}},{a:'A'},now)).toHaveLength(1));
 it('includes the 30-hour boundary without warning',()=>expect(collectionAlerts({a:{...good,lastSuccess:'2026-11-03T06:00:00Z'}},{a:'A'},now)).toHaveLength(0));
});
