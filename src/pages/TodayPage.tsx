import { useCallback, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { AppShell } from '../widgets/AppShell';
import { RecommendationCard } from '../widgets/RecommendationCard';
import { TodaySummaryCard } from '../widgets/TodaySummaryCard';
import { Button } from '../shared/ui/kit/Button';
import { SectionHeader } from '../shared/ui/kit/SectionHeader';
import { Surface } from '../shared/ui/kit/Surface';
import { apiGet, apiPost, offlineFallbackEnabled } from '../shared/api/client';
import { MOCK_TODAY_COCKPIT } from '../shared/api/mocks';
import { TodayCockpitResponseSchema, type CockpitRecommendation } from '../shared/api/schemas';
import { useSessionStore } from '../app/store/session';
import './TodayPage.css';

function withFallback<T>(promise: Promise<T>, fallback: T): Promise<T> {
  return offlineFallbackEnabled ? promise.catch(() => fallback) : promise;
}

export function TodayPage() {
  const qc = useQueryClient();
  const { userId } = useSessionStore();
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const cockpitQuery = useQuery({
    queryKey: ['today-cockpit', userId],
    queryFn: () =>
      withFallback(
        apiGet(`/api/v1/users/${userId}/today-cockpit`, TodayCockpitResponseSchema),
        MOCK_TODAY_COCKPIT,
      ),
    enabled: !!userId,
  });

  const completeMutation = useMutation({
    mutationFn: (taskId: string) => apiPost(`/api/v1/tasks/${taskId}/completions`, {}),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['today-cockpit', userId] });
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
    toast('Система учтёт, что этот шаг сейчас неуместен', { icon: '🧭' });
  }, []);

  const handleDefer = useCallback((taskId: string) => {
    setDismissed((prev) => new Set([...prev, taskId]));
    toast('Шаг отложен — главное вернуть feedback позже', { icon: '⏭' });
  }, []);

  const cockpit = cockpitQuery.data;
  const visibleRecommendations: CockpitRecommendation[] = useMemo(
    () => (cockpit?.recommendations ?? []).filter((item) => !dismissed.has(item.taskId)).slice(0, 5),
    [cockpit?.recommendations, dismissed],
  );

  const isLoading = cockpitQuery.isLoading;
  const isError = cockpitQuery.isError && !cockpit;

  return (
    <AppShell title="LifeOS">
      <div className="today-page">
        <TodaySummaryCard
          lifeState={cockpit?.currentLifeState}
          calibrationAccuracy={cockpit?.digitalTwin?.calibrationAccuracy ?? null}
          feedbackScore={cockpit?.feedback.overallFeedbackScore ?? 0}
          completedToday={cockpit?.feedback.totalRecords ?? 0}
        />

        {cockpit?.digitalTwin && (
          <Surface tone="secondary" variant="elevated" className="today-page__hero-block">
            <p className="today-page__eyebrow">Digital Twin</p>
            <h3 className="today-page__hero-title">Что система видит прямо сейчас</h3>
            <p className="today-page__hero-copy">{cockpit.digitalTwin.narrative}</p>
            <div className="today-page__hero-grid">
              <div>
                <strong>Риск</strong>
                <p>{cockpit.digitalTwin.risk}</p>
              </div>
              <div>
                <strong>Окно возможностей</strong>
                <p>{cockpit.digitalTwin.opportunity}</p>
              </div>
            </div>
          </Surface>
        )}

        <SectionHeader
          title="Лучшие действия на сегодня"
          description="Не просто список задач, а следующий шаг с объяснением причин"
        />

        {isLoading && (
          <div className="today-page__skeleton">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {isError && (
          <Surface tone="default" variant="filled" className="today-page__error">
            <p>Не удалось загрузить cockpit дня</p>
            <Button variant="tonal" size="sm" onClick={() => cockpitQuery.refetch()}>
              Повторить
            </Button>
          </Surface>
        )}

        {!isLoading && visibleRecommendations.length > 0 && (
          <div className="today-page__list">
            {visibleRecommendations.map((item) => (
              <RecommendationCard key={item.taskId} item={item} onDone={handleDone} onSkip={handleSkip} onDefer={handleDefer} />
            ))}
          </div>
        )}

        {!isLoading && visibleRecommendations.length === 0 && (
          <Surface tone="primary" variant="filled" className="today-page__empty">
            <span className="today-page__empty-icon">🎉</span>
            <p className="today-page__empty-title">На сегодня явных следующих шагов больше нет</p>
            <p className="today-page__empty-sub">Это хороший момент оставить feedback по уже сделанным действиям или перейти к weekly review.</p>
          </Surface>
        )}

        {cockpit && (
          <>
            <SectionHeader title="Почему это влияет на траекторию" />
            <div className="today-page__goals">
              {cockpit.goals.map((goal) => (
                <Surface key={goal.goalId} tone="secondary" variant="filled" className="today-page__goal-chip">
                  <div>
                    <span className="today-page__goal-title">{goal.title}</span>
                    <p className="today-page__goal-copy">{goal.todayContribution}</p>
                  </div>
                  <span className="today-page__goal-progress">{Math.round(goal.progressPercent)}%</span>
                </Surface>
              ))}
            </div>

            <SectionHeader title="Как система адаптируется" />
            <Surface tone="tertiary" variant="filled" className="today-page__adaptation">
              <p className="today-page__adaptation-title">Последняя корректировка</p>
              <p className="today-page__adaptation-copy">{cockpit.adaptation.summary}</p>
              <div className="today-page__adaptation-grid">
                <span>Feedback в окне: {cockpit.adaptation.feedbackRecordsWindow}</span>
                <span>
                  Δ calibration:{' '}
                  {cockpit.adaptation.calibrationDelta != null
                    ? cockpit.adaptation.calibrationDelta.toFixed(2)
                    : '—'}
                </span>
                <span>{cockpit.adaptation.hasRecentLearning ? 'Есть недавнее обучение' : 'Обучение пока слабое'}</span>
              </div>
            </Surface>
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
