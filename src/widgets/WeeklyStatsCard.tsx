import { Card } from '../shared/ui/kit/Card';
import { MetricTile } from '../shared/ui/kit/MetricTile';
import { ProgressRing } from '../shared/ui/kit/ProgressRing';
import { PanelList } from '../shared/ui/kit/PanelList';
import { SectionHeader } from '../shared/ui/kit/SectionHeader';
import type { MOCK_WEEKLY_REVIEW } from '../shared/api/mocks';
import './WeeklyStatsCard.css';

type WeeklyData = typeof MOCK_WEEKLY_REVIEW;

interface Props {
  data: WeeklyData;
}

export function WeeklyStatsCard({ data }: Props) {
  return (
    <div className="weekly-stats">
      <Card tone="primary" variant="elevated" className="weekly-stats__hero">
        <div className="weekly-stats__hero-top">
          <div>
            <p className="weekly-stats__period">{data.periodLabel}</p>
            <h2 className="weekly-stats__headline">
              {data.completedActions} действий
            </h2>
            <p className="weekly-stats__sub">
              из которых <strong>{data.helpfulActions}</strong> были полезны
            </p>
          </div>
          <ProgressRing value={data.adherencePercent} size={80} />
        </div>

        <div className="weekly-stats__metrics">
          <MetricTile
            label="Выполнено"
            value={String(data.completedActions)}
            hint="за неделю"
          />
          <MetricTile
            label="Adherence"
            value={`${data.adherencePercent}%`}
            hint="план vs факт"
          />
          <MetricTile
            label="Оценка"
            value={`${data.avgSatisfaction}/10`}
            hint="среднее"
          />
        </div>
      </Card>

      <SectionHeader
        title="Сильные стороны"
        description="Что работает хорошо"
      />
      <PanelList
        items={data.strengths.map((s) => ({ title: s, meta: '✓ Продолжай', end: <span>💚</span> }))}
      />

      <SectionHeader
        title="Области роста"
        description="Что можно улучшить"
      />
      <PanelList
        items={data.weaknesses.map((w) => ({ title: w, meta: '↑ Фокус', end: <span>⚠️</span> }))}
      />

      <Card className="weekly-stats__top-task">
        <p className="weekly-stats__top-task-label">🏆 Лучшая задача недели</p>
        <p className="weekly-stats__top-task-value">{data.topTask}</p>
      </Card>
    </div>
  );
}
