import news from '../../public/data/news.json';
import status from '../../public/data/sources.json';
import { sources } from '../lib/sources/index.ts';
import { kstDate } from '../lib/date.ts';
import type { Item, SourceStatus } from '../lib/types.ts';
import Board from './board';

export default function Page() {
  const now = new Date();
  return <Board items={news as Item[]} statuses={status as Record<string, SourceStatus>} sourceNames={Object.fromEntries(sources(now).map(s => [s.id, s.name]))} today={kstDate(now)} now={now.toISOString()} />;
}
