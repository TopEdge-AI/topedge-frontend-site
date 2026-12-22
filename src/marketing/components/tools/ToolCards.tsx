import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { FreeTool } from '../../data/freeTools';
import ToolVisual from './ToolVisual';
import '../../styles/tools.css';

/** One tool as a link cell: the whole cell is the link. It sits in an `.fx-cells` grid. */
export function ToolCard({ tool }: { tool: FreeTool }) {
  return (
    <Link to={tool.href} className="mkt-tool-card">
      <span className="mkt-tool-card__copy">
        <span className="mkt-tool-card__tag">Free · {tool.tag}</span>
        <span className="mkt-tool-card__title">{tool.title}</span>
        <span className="mkt-tool-card__body">{tool.body}</span>
        <span className="mkt-tool-card__cta">
          Open the tool <ArrowRight aria-hidden />
        </span>
      </span>
      <ToolVisual tool={tool} />
    </Link>
  );
}
