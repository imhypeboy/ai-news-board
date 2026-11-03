import { notFound } from 'next/navigation';
import Board from '../board';
import news from '../../../public/data/news.json';
import status from '../../../public/data/sources.json';
import { kstDate } from '../../lib/date.ts';
import { sources } from '../../lib/sources/index.ts';
import { COMPANIES, KINDS, type Item, type SourceStatus } from '../../lib/types.ts';
import './qa.css';

// Synthetic content stays behind a production 404; the real Board receives props unchanged.
export default async function Preview({searchParams}:{searchParams:Promise<{data?:string;large?:string}>}) {
  if(process.env.NODE_ENV!=='development') notFound();
  const params=await searchParams;
  const now=new Date();const today=kstDate(now);
  const base:Item={id:'openai-qa-one',company:'openai',title:'QA: 新しい音声モデル — multilingual speech API',url:'https://example.com/qa',date:today,kind:'model',source:'openai-news',summary:null};
  const worst:Item[]=Array.from({length:12},(_,i)=>({...base,id:`${COMPANIES[i%5]}-qa-${i}`,company:COMPANIES[i%5]!,kind:KINDS[i%6]!,title:i===0?'QA: OpenAIRealtimeSpeechToSpeechTranscriptionWithSpeakerDiarizationAndEnterpriseComplianceAPI2026':i===1?'QA: 새 모델의 음성·영상 입력과 함수 호출, 기업용 보안 및 데이터 보관 설정을 함께 변경하는 API 업데이트 안내':'QA: AI API 업데이트',summary:i===2?'QA: 모델 출시와 동시에 API 응답 형식, 도구 호출 방식, 지원 언어와 이용 가능 지역이 달라집니다. 기존 서비스를 이전할 때 확인할 호환성 변경 사항과 지원 종료 일정도 함께 안내합니다.':null,url:`https://example.com/qa/${i}`}));
  const mode=params.data??'demo';
  const items=mode==='empty'?[]:mode==='one'?[base]:mode==='worst'?worst:mode==='many'?Array.from({length:1000},(_,i)=>({...worst[i%worst.length]!,id:`${COMPANIES[i%5]}-qa-many-${i}`})):news as Item[];
  return <div className={params.large==='1'?'qa-large':'qa-normal'}><Board items={items} statuses={status as Record<string,SourceStatus>} sourceNames={Object.fromEntries(sources(now).map(s=>[s.id,s.name]))} today={today} now={now.toISOString()}/><nav className="qa-switch" aria-label="QA 데이터">{['demo','worst','empty','one','many'].map(m=><a key={m} aria-current={m===mode?'page':undefined} href={`?data=${m}&large=${params.large??'0'}`}>{m}</a>)}<a href={`?data=${mode}&large=${params.large==='1'?'0':'1'}`}>글자 200%</a></nav></div>;
}
