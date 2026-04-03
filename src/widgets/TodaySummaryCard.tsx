import { Card } from '../shared/ui/kit/Card';
import { MetricTile } from '../shared/ui/kit/MetricTile';
import { ProgressRing } from '../shared/ui/kit/ProgressRing';
import type { LifeStateResponse } from '../shared/api/schemas';
import './TodaySummaryCard.css';

interface Props {
  lifeState: LifeStateResponse | null | undefined;
  adherencePercent?: number;
  completedToday?: number;
}

export function TodaySummaryCard({ lifeState, adherencePercent = 0, completedToday = 0 }: Props) {
  const greeting = getGreeting();

  return (
    <Card className="summary-card" tone="primary" variant="elevated">
      <div className="summary-card__top">
        <div>
          <p className="summary-card__greeting">{greeting}</p>
          <h2 className="summary-card__headline">Вот твой план на сегодня</h2>
        </div>
        <ProgressRing value={adherencePercent} size={72} />
      </div>

      {lifeState && (
        <div className="summary-card__metrics">
          <MetricTile
            label="Энергия"
            value={`${lifeState.energyLevel}%`}
            hint={energyHint(lifeState.energyLevel)}
          />
          <MetricTile
            label="Стресс"
            value={`${lifeState.stressLevel}%`}
            hint={stressHint(lifeState.stressLevel)}
          />
          <MetricTile
            label="Фокус"
            value={`${lifeState.focusLevel}%`}
            hint={focusHint(lifeState.focusLevel)}
          />
        </div>
      )}

      {completedToday > 0 && (
        <p className="summary-card__completed">
          ✓ Выполнено сегодня: <strong>{completedToday}</strong>
        </p>
      )}
    </Card>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Доброе утро 🌅';
  if (h < 18) return 'Добрый день ☀️';
  return 'Добрый вечер 🌙';
}

function energyHint(v: number): string {
  if (v >= 70) return 'Высокая';
  if (v >= 40) return 'Средняя';
  return 'Низкая';
}
function stressHint(v: number): string {
  if (v >= 70) return 'Высокий';
  if (v >= 40) return 'Умеренный';
  return 'Низкий';
}
function focusHint(v: number): string {
  if (v >= 70) return 'Острый';
  if (v >= 40) return 'Нормальный';
  return 'Рассеянный';
}
