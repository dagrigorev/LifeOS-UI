import { useQuery } from '@tanstack/react-query';
import { AppShell } from '../widgets/AppShell';
import { SectionHeader } from '../shared/ui/kit/SectionHeader';
import { Surface } from '../shared/ui/kit/Surface';
import { Button } from '../shared/ui/kit/Button';
import { MetricTile } from '../shared/ui/kit/MetricTile';
import { WeeklyReviewResponseSchema } from '../shared/api/schemas';
import { MOCK_WEEKLY_REVIEW } from '../shared/api/mocks';
import { apiGet, offlineFallbackEnabled } from '../shared/api/client';
import { useSessionStore } from '../app/store/session';
import './WeeklyReviewPage.css';

function withFallback<T>(promise: Promise<T>, fallback: T): Promise<T> {
  return offlineFallbackEnabled ? promise.catch(() => fallback) : promise;
}

export function WeeklyReviewPage() {
  const { userId } = useSessionStore();

  const reviewQuery = useQuery({
    queryKey: ['weekly-review', userId],
    queryFn: () => withFallback(apiGet(`/api/v1/users/${userId}/weekly-review`, WeeklyReviewResponseSchema), MOCK_WEEKLY_REVIEW),
    enabled: !!userId,
  });

  const review = reviewQuery.data ?? MOCK_WEEKLY_REVIEW;

  return (
    <AppShell title="Недельный обзор">
      <div className="review-page">
        <SectionHeader title="Что реально произошло за неделю" description="Не отчёт ради отчёта, а разбор качества рекомендаций и траектории" />

        <Surface tone="primary" variant="elevated" className="review-page__summary">
          <div className="review-page__grid">
            <MetricTile label="Выполнено" value={String(review.completedTasks)} hint="действий с фактом завершения" />
            <MetricTile label="Feedback" value={String(review.feedbackCount)} hint="оценочных записей" />
            <MetricTile label="Полезность" value={`${Math.round(review.recommendationUsefulness * 100)}%`} hint="насколько рекомендации сработали" />
            <MetricTile label="Calibration" value={review.calibrationAccuracy != null ? `${Math.round(review.calibrationAccuracy * 100)}%` : '—'} hint="точность цифрового двойника" />
          </div>
          <p className="review-page__narrative">{review.narrative}</p>
        </Surface>

        <div className="review-page__columns">
          <Surface tone="secondary" variant="filled" className="review-page__panel">
            <h3 className="review-page__panel-title">Что сработало</h3>
            <ul className="review-page__list">
              {review.whatWorked.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Surface>

          <Surface tone="tertiary" variant="filled" className="review-page__panel">
            <h3 className="review-page__panel-title">Что не сработало</h3>
            <ul className="review-page__list">
              {review.whatDidNotWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Surface>
        </div>

        <Surface tone="secondary" variant="filled" className="review-page__cta">
          <p className="review-page__cta-title">Следующая корректировка системы</p>
          <p className="review-page__cta-sub">{review.nextAdjustment}</p>
          <Button variant="filled" size="md">Вернуться в Today →</Button>
        </Surface>
      </div>
    </AppShell>
  );
}
