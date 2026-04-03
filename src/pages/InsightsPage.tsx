import { useQuery } from '@tanstack/react-query';
import { AppShell } from '../widgets/AppShell';
import { InsightCard } from '../widgets/InsightCard';
import { SectionHeader } from '../shared/ui/kit/SectionHeader';
import { Surface } from '../shared/ui/kit/Surface';
import { MetricTile } from '../shared/ui/kit/MetricTile';
import { apiGet, offlineFallbackEnabled } from '../shared/api/client';
import { InsightsResponseSchema } from '../shared/api/schemas';
import { MOCK_INSIGHTS } from '../shared/api/mocks';
import { useSessionStore } from '../app/store/session';
import './InsightsPage.css';

function withFallback<T>(promise: Promise<T>, fallback: T): Promise<T> {
  return offlineFallbackEnabled ? promise.catch(() => fallback) : promise;
}

export function InsightsPage() {
  const { userId } = useSessionStore();

  const insightsQuery = useQuery({
    queryKey: ['insights', userId],
    queryFn: () => withFallback(apiGet(`/api/v1/users/${userId}/insights`, InsightsResponseSchema), MOCK_INSIGHTS),
    enabled: !!userId,
  });

  const insights = insightsQuery.data ?? MOCK_INSIGHTS;

  return (
    <AppShell title="Инсайты">
      <div className="insights-page">
        <Surface tone="primary" variant="elevated" className="insights-page__stats">
          <p className="insights-page__stats-label">Signals → Feedback → Learning</p>
          <div className="insights-page__stats-grid">
            <MetricTile label="Лучшее окно" value={insights.metrics.bestFocusWindow} hint="когда чаще попадаем в контекст" />
            <MetricTile label="Риск перегруза" value={insights.metrics.overloadRisk} hint="по свежим сигналам и отклонению" />
            <MetricTile label="Полезность" value={`${Math.round(insights.metrics.recommendationUsefulness * 100)}%`} hint="насколько рекомендации реально заходят" />
          </div>
        </Surface>

        <SectionHeader title="Что система заметила" description="Не декоративные карточки, а выводы из реальных read-моделей" />

        <div className="insights-page__list">
          {insights.patterns.map((pattern) => (
            <InsightCard
              key={pattern.id}
              insight={{
                id: pattern.id,
                icon: pattern.tone === 'tertiary' ? '⚠️' : pattern.tone === 'secondary' ? '🧩' : '✨',
                title: pattern.title,
                description: `${pattern.description} ${pattern.evidence}`,
                tone: pattern.tone as 'primary' | 'secondary' | 'tertiary',
              }}
            />
          ))}
        </div>

        <Surface tone="secondary" variant="filled" className="insights-page__footer">
          <p className="insights-page__footer-text">
            Calibration: {insights.metrics.calibrationAccuracy != null ? `${Math.round(insights.metrics.calibrationAccuracy * 100)}%` : 'ещё мало данных'} ·
            signal window: {insights.metrics.signalCountWindow} · feedback window: {insights.metrics.feedbackCountWindow}
          </p>
        </Surface>
      </div>
    </AppShell>
  );
}
