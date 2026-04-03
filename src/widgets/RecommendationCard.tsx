import { useNavigate } from 'react-router-dom';
import { Card } from '../shared/ui/kit/Card';
import { Button } from '../shared/ui/kit/Button';
import { Chip } from '../shared/ui/kit/Chip';
import type { RankedTaskDto } from '../shared/api/schemas';
import './RecommendationCard.css';

interface Props {
  item: RankedTaskDto;
  onDone: (taskId: string) => void;
  onSkip: (taskId: string) => void;
  onDefer: (taskId: string) => void;
}

const REASON_LABELS: Record<string, string> = {
  high_goal_impact: 'Важно для цели',
  good_energy_match: 'Совпадает с энергией',
  low_friction: 'Легко начать',
  high_focus_match: 'Подходит для фокуса',
  urgent: 'Срочно',
  moderate_impact: 'Умеренный эффект',
};

function effortLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} мин`;
  return `${Math.floor(minutes / 60)} ч ${minutes % 60 ? `${minutes % 60} мин` : ''}`.trim();
}

export function RecommendationCard({ item, onDone, onSkip, onDefer }: Props) {
  const navigate = useNavigate();
  const { task, reasonCodes, compositeScore, rank } = item;

  const handleDone = () => {
    onDone(task.id);
    navigate(`/feedback/${task.id}?title=${encodeURIComponent(task.title ?? '')}`);
  };

  return (
    <Card className="rec-card">
      <div className="rec-card__meta">
        <span className="rec-card__rank">#{rank}</span>
        <span className="rec-card__score">{Math.round(compositeScore * 100)}% match</span>
        <span className="rec-card__effort">⏱ {effortLabel(task.effortMinutes)}</span>
      </div>

      <h3 className="rec-card__title">{task.title ?? 'Без названия'}</h3>

      {task.notes && <p className="rec-card__notes">{task.notes}</p>}

      {reasonCodes && reasonCodes.length > 0 && (
        <div className="rec-card__chips">
          {reasonCodes.slice(0, 2).map((code) => (
            <Chip key={code} tone="primary">
              {REASON_LABELS[code] ?? code}
            </Chip>
          ))}
        </div>
      )}

      <div className="rec-card__actions">
        <Button variant="filled" size="sm" onClick={handleDone}>
          ✓ Сделать
        </Button>
        <Button variant="outlined" size="sm" onClick={() => onDefer(task.id)}>
          ⏭ Позже
        </Button>
        <Button variant="text" size="sm" onClick={() => onSkip(task.id)}>
          ✕ Не подходит
        </Button>
      </div>
    </Card>
  );
}
