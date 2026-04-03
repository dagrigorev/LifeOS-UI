import { useQuery } from '@tanstack/react-query';
import { AppShell } from '../widgets/AppShell';
import { WeeklyStatsCard } from '../widgets/WeeklyStatsCard';
import { SectionHeader } from '../shared/ui/kit/SectionHeader';
import { Surface } from '../shared/ui/kit/Surface';
import { Button } from '../shared/ui/kit/Button';
import { DashboardResponseSchema } from '../shared/api/schemas';
import { MOCK_DASHBOARD, MOCK_WEEKLY_REVIEW } from '../shared/api/mocks';
import { apiGet } from '../shared/api/client';
import { useSessionStore } from '../app/store/session';
import './WeeklyReviewPage.css';

export function WeeklyReviewPage() {
  const { userId } = useSessionStore();

  const dashQuery = useQuery({
    queryKey: ['dashboard', userId],
    queryFn: () =>
      apiGet(`/api/v1/users/${userId}/dashboard`, DashboardResponseSchema).catch(
        () => MOCK_DASHBOARD,
      ),
    enabled: !!userId,
  });

  const dashboard = dashQuery.data ?? MOCK_DASHBOARD;

  // Build weekly review data from dashboard + mocks
  const weeklyData = {
    ...MOCK_WEEKLY_REVIEW,
    completedActions: dashboard.adherence?.completedCount ?? MOCK_WEEKLY_REVIEW.completedActions,
    helpfulActions: Math.round(
      (dashboard.adherence?.completedCount ?? 12) * 0.67,
    ),
    adherencePercent: Math.round(dashboard.adherence?.adherencePercent ?? 67),
  };

  return (
    <AppShell title="Недельный обзор">
      <div className="review-page">
        <SectionHeader
          title="Эта неделя"
          description="Анализ твоей активности"
        />

        {dashQuery.isLoading ? (
          <ReviewSkeleton />
        ) : (
          <WeeklyStatsCard data={weeklyData} />
        )}

        <Surface tone="tertiary" variant="filled" className="review-page__cta">
          <p className="review-page__cta-title">Готов к следующей неделе?</p>
          <p className="review-page__cta-sub">
            Система уже подготовила рекомендации на завтра
          </p>
          <Button variant="filled" size="md">
            Смотреть план →
          </Button>
        </Surface>
      </div>
    </AppShell>
  );
}

function ReviewSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            height: i === 1 ? 200 : 80,
            borderRadius: 20,
            background: 'var(--lo-surface-high)',
            animation: 'shimmer 1.4s ease infinite',
            backgroundSize: '200% 100%',
          }}
        />
      ))}
    </div>
  );
}
