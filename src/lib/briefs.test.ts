import { expect, it } from 'vitest';
import briefs from './briefs.json';
it('keeps editorial briefs short, Korean and linked to HTTPS sources',()=>{
 for(const brief of Object.values(briefs)){expect(brief.text).toMatch(/[가-힣]/);expect(brief.text.length).toBeLessThanOrEqual(220);expect(new URL(brief.sourceUrl).protocol).toBe('https:');expect(['title','article']).toContain(brief.basis);}
});
