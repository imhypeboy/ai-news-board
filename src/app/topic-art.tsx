import type { Item } from '../lib/types.ts';

export default function TopicArt({item}: {item: Item}) {
  const image = /nano banana|image|imagen/i.test(item.title);
  const audio = /voice|audio|live translate|speech/i.test(item.title);
  return <svg className="hero-art" aria-hidden="true" viewBox="0 0 160 132" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    {audio ? <g strokeWidth="7" strokeLinecap="round">
      {[12,38,22,68,92,42,16,54,74,36,14].map((h,i) =>
        <path key={i} opacity={.55+h/210} d={`M${20+i*12} ${66-h/2}v${h}`}/>)}
    </g> : image ? <g>
      <rect x="24" y="26" width="101" height="76" rx="12" transform="rotate(-14 74 64)" fill="currentColor" fillOpacity=".22"/>
      <g transform="rotate(10 89 70)">
        <rect x="38" y="32" width="102" height="78" rx="12" fill="var(--v2)"/>
        <circle cx="65" cy="54" r="8" fill="currentColor"/>
        <path d="M47 94l25-24 15 13 22-26 22 28v14H47Z" fill="currentColor" fillOpacity=".72"/>
      </g>
    </g> : item.kind === 'model' ? <g>
      {[2,1,0].map(i => <path key={i} transform={`translate(0 ${i*21})`} d="M80 12l60 30-60 30-60-30Z" fill="currentColor" fillOpacity={.55-i*.19}/>)}
    </g> : <g transform="rotate(12 80 66)">
      <rect x="36" y="21" width="74" height="94" rx="10" fill="currentColor" fillOpacity=".2"/>
      <rect x="48" y="12" width="74" height="94" rx="10" fill="var(--v2)"/>
      <path d="M63 31h43M63 41h28" strokeWidth="4" strokeLinecap="round"/>
      <path d="M68 87V70M85 87V54M102 87V63" strokeWidth="10"/>
    </g>}
  </svg>;
}
