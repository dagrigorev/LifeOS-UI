import { useQuery } from '@tanstack/react-query';
import { AppShell } from '../widgets/AppShell';
import { InsightCard } from '../widgets/InsightCard';
import { SectionHeader } from '../shared/ui/kit/SectionHeader';
import { Surface } from '../shared/ui/kit/Surface';
import { MetricTile } from '../shared/ui/kit/MetricTile';
import { apiGet } from '../shared/api/client';
import { FeedbackSummarySchema } from '../shared/api/schemas';
import { MOCK_INSIGHTS, MOCK_FEEDBACK_SUMMARY } from '../shared/api/mocks';
import { useSessionStore } from '../app/store/session';
import './InsightsPage.css';

export function InsightsPage() {
  const { userId } = useSessionStore();

  const summaryQuery = useQuery({
    queryKey: ['feedback-summary', userId],
    queryFn: () =>
      apiGet(
        `/api/v1/users/${userId}/feedback-records/summary`,
        FeedbackSummarySchema,
      ).catch(() => MOCK_FEEDBACK_SUMMARY),
    enabled: !!userId,
  });

  const summary = summaryQuery.data ?? MOCK_FEEDBACK_SUMMARY;
  const insights = MOCK_INSIGHTS; // insights derived from signals, shown as mock

  return (
    <AppShell title="Инсайты">
      <div className="insights-page">
        {/* Stats overview */}
        <Surface tone="primary" variant="elevated" className="insights-page__stats">
          <p className="insights-page__stats-label">Твои результаты</p>
          <div className="insights-page__stats-grid">
            <MetricTile
              label="Средняя оценка"
              value={`${summary.avgSatisfaction?.toFixed(1) ?? '—'}/10`}
              hint="удовлетворённость"
            />
            <MetricTile
              label="Точность"
              value={`${Math.round(100 - (summary.avgDeviation ?? 0))}%`}
              hint="совпадение с ожиданиями"
            />
            <MetricTile
              label="Записей"
              value={String(summary.feedbackCount ?? 0)}
              hint="всего фидбека"
            />
          </div>
        </Surface>

        <SectionHeader
          title="Мы заметили"
          description="Паттерны из твоих данных"
        />

        {insights.length === 0 ? (
          <Surface tone="default" variant="filled" className="insights-page__empty">
            <span className="insights-page__empty-icon">🔍</span>
            <p className="insights-page__empty-title">Пока данных мало</p>
            <p className="insights-page__empty-sub">
              Выполни несколько задач и оставь фидбек — система начнёт обучаться
            </p>
          </Surface>
        ) : (
          <div className="insights-page__list">
            {insights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        )}

        <Surface tone="secondary" variant="filled" className="insights-page__footer">
          <p className="insights-page__footer-text">
            💡 Инсайты обновляются по мере накопления данных о твоих привычках и предпочтениях
          </p>
        </Surface>
      </div>
    </AppShell>
  );
}
