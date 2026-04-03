import { useNavigate } from 'react-router-dom';
import { Card } from '../shared/ui/kit/Card';
import { Button } from '../shared/ui/kit/Button';
import { Chip } from '../shared/ui/kit/Chip';
import type { CockpitRecommendation } from '../shared/api/schemas';
import './RecommendationCard.css';

interface Props {
  item: CockpitRecommendation;
  onDone: (taskId: string) => void;
  onSkip: (taskId: string) => void;
  onDefer: (taskId: string) => void;
}

const REASON_LABELS: Record<string, string> = {
  high_goal_impact: 'Сильный вклад в цель',
  good_energy_match: 'Совпадает с состоянием',
  low_friction: 'Легко начать',
  high_focus_match: 'Подходит для фокуса',
  urgent: 'Нужно скоро',
  moderate_impact: 'Полезный шаг',
};

export function RecommendationCard({ item, onDone, onSkip, onDefer }: Props) {
  const navigate = useNavigate();

  const handleDone = () => {
    onDone(item.taskId);
    navigate(`/feedback/${item.taskId}?title=${encodeURIComponent(item.title)}`);
  };

  return (
    <Card className="rec-card">
      <div className="rec-card__meta">
        <span className="rec-card__rank">#{item.rank}</span>
        <span className="rec-card__score">{Math.round(item.totalScore * 100)}% match</span>
        <span className="rec-card__effort">🎯 Impact {Math.round(item.expectedImpactPercent)}%</span>
      </div>

      <h3 className="rec-card__title">{item.title}</h3>

      <p className="rec-card__notes">{item.aiExplanation ?? item.explanation}</p>

      {item.reasonCodes.length > 0 && (
        <div className="rec-card__chips">
          {item.reasonCodes.slice(0, 3).map((code) => (
            <Chip key={code} tone="primary">
              {REASON_LABELS[code] ?? code}
            </Chip>
          ))}
        </div>
      )}

      <div className="rec-card__chips" style={{ marginTop: 8 }}>
        <Chip tone="secondary">Почему сейчас: {item.whyNow}</Chip>
      </div>
      <div className="rec-card__chips" style={{ marginTop: 8 }}>
        <Chip tone="tertiary">Риск: {item.riskNote}</Chip>
      </div>

      <div className="rec-card__actions">
        <Button variant="filled" size="sm" onClick={handleDone}>
          ✓ Сделать
        </Button>
        <Button variant="outlined" size="sm" onClick={() => onDefer(item.taskId)}>
          ⏭ Позже
        </Button>
        <Button variant="text" size="sm" onClick={() => onSkip(item.taskId)}>
          ✕ Не подходит
        </Button>
      </div>
    </Card>
  );
}
