import { Surface } from '../shared/ui/kit/Surface';
import type { SurfaceTone } from '../shared/ui/kit/Surface';
import './InsightCard.css';

export interface InsightItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  tone: SurfaceTone;
}

interface Props {
  insight: InsightItem;
}

export function InsightCard({ insight }: Props) {
  return (
    <Surface tone={insight.tone} variant="elevated" className="insight-card">
      <span className="insight-card__icon">{insight.icon}</span>
      <div className="insight-card__body">
        <p className="insight-card__title">{insight.title}</p>
        <p className="insight-card__desc">{insight.description}</p>
      </div>
    </Surface>
  );
}
