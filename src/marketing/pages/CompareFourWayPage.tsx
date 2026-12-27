import CompareMultiWayPage from './CompareMultiWayPage';
import { fourWayConfig } from '../data/compareMultiWay';
import { compareThreeWayModifiedIso } from '../data/contentDates';

/**
 * The one multi-vendor board. The 3-way board (WATI and AiSensy only) was merged
 * into it on 28 Dec 2026 and 301s here.
 */
export default function CompareFourWayPage() {
  return <CompareMultiWayPage config={fourWayConfig(compareThreeWayModifiedIso())} />;
}
