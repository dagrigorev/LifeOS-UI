import { useCallback, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { AppShell } from '../widgets/AppShell';
import { TodaySummaryCard } from '../widgets/TodaySummaryCard';
import { RecommendationCard } from '../widgets/RecommendationCard';
import { SectionHeader } from '../shared/ui/kit/SectionHeader';
import { Surface } from '../shared/ui/kit/Surface';
import { Button } from '../shared/ui/kit/Button';
import { apiGet, apiPost } from '../shared/api/client';
import {
  DailyRecommendationDtoSchema,
  DashboardResponseSchema,
  type RankedTaskDto,
} from '../shared/api/schemas';
import { MOCK_RECOMMENDATIONS, MOCK_DASHBOARD } from '../shared/api/mocks';
import { useSessionStore } from '../app/store/session';
import './TodayPage.css';

export function TodayPage() {
  const { userId } = useSessionStore();
  const qc = useQueryClient();
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  // Dashboard — summary data
  const dashQuery = useQuery({
    queryKey: ['dashboard', userId],
    queryFn: () =>
      apiGet(`/api/v1/users/${userId}/dashboard`, DashboardResponseSchema).catch(
        () => MOCK_DASHBOARD,
      ),
    enabled: !!userId,
  });

  // Today's recommendations
  const recQuery = useQuery({
    queryKey: ['recommendations', userId],
    queryFn: () =>
      apiGet(
        `/api/v1/users/${userId}/recommendations/today`,
        DailyRecommendationDtoSchema,
      ).catch(() => MOCK_RECOMMENDATIONS),
    enabled: !!userId,
  });

  // Complete task action
  const completeMutation = useMutation({
    mutationFn: (taskId: string) =>
      apiPost(`/api/v1/tasks/${taskId}/completions`, {}),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['dashboard', userId] });
    },
    onError: () => {
      // silently ok — feedback page still opens
    },
  });

  const handleDone = useCallback(
    (taskId: string) => {
      completeMutation.mutate(taskId);
      setDismissed((prev) => new Set([...prev, taskId]));
    },
    [completeMutation],
  );

  const handleSkip = useCallback((taskId: string) => {
    setDismissed((prev) => new Set([...prev, taskId]));
    toast('Задача убрана из списка', { icon: '🚫' });
  }, []);

  const handleDefer = useCallback((taskId: string) => {
    setDismissed((prev) => new Set([...prev, taskId]));
    toast('Задача перенесена', { icon: '⏭' });
  }, []);

  const dashboard = dashQuery.data;
  const rec = recQuery.data;

  const visibleTasks: RankedTaskDto[] =
    (rec?.rankedTasks ?? []).filter((t) => !dismissed.has(t.task.id)).slice(0, 5);

  const isLoading = dashQuery.isLoading || recQuery.isLoading;
  const isError = dashQuery.isError && recQuery.isError;

  return (
    <AppShell title="LifeOS">
      <div className="today-page">
        {/* Summary card */}
        <TodaySummaryCard
          lifeState={dashboard?.currentLifeState}
          adherencePercent={dashboard?.adherence?.adherencePercent ?? 0}
          completedToday={dashboard?.adherence?.completedCount ?? 0}
        />

        {/* Recommendations section */}
        <SectionHeader
          title="На сегодня"
          description={
            rec
              ? `${rec.totalCandidates} задач, отобрано ${rec.rankedTasks?.length ?? 0}`
              : 'Загрузка...'
          }
        />

        {isLoading && (
          <div className="today-page__skeleton">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {isError && !rec && (
          <Surface tone="default" variant="filled" className="today-page__error">
            <p>Не удалось загрузить рекомендации</p>
            <Button
              variant="tonal"
              size="sm"
              onClick={() => recQuery.refetch()}
            >
              Повторить
            </Button>
          </Surface>
        )}

        {!isLoading && visibleTasks.length === 0 && (
          <Surface tone="primary" variant="filled" className="today-page__empty">
            <span className="today-page__empty-icon">🎉</span>
            <p className="today-page__empty-title">Всё выполнено!</p>
            <p className="today-page__empty-sub">На сегодня больше нет задач. Отдыхай!</p>
          </Surface>
        )}

        {!isLoading && visibleTasks.length > 0 && (
          <div className="today-page__list">
            {visibleTasks.map((item) => (
              <RecommendationCard
                key={item.task.id}
                item={item}
                onDone={handleDone}
                onSkip={handleSkip}
                onDefer={handleDefer}
              />
            ))}
          </div>
        )}

        {/* Active goals strip */}
        {dashboard?.activeGoals && dashboard.activeGoals.length > 0 && (
          <>
            <SectionHeader title="Активные цели" />
            <div className="today-page__goals">
              {dashboard.activeGoals.map((goal) => (
                <Surface key={goal.id} tone="secondary" variant="filled" className="today-page__goal-chip">
                  <span className="today-page__goal-title">{goal.title}</span>
                  <span className="today-page__goal-progress">
                    {Math.round(goal.progressPercent)}%
                  </span>
                </Surface>
              ))}
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}

function SkeletonCard() {
  return (
    <div className="today-page__skeleton-card">
      <div className="skeleton skeleton--sm" />
      <div className="skeleton skeleton--lg" />
      <div className="skeleton skeleton--md" />
      <div className="skeleton skeleton--actions" />
    </div>
  );
}
