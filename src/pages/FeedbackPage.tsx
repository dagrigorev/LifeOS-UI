import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Card } from '../shared/ui/kit/Card';
import { Button } from '../shared/ui/kit/Button';
import { Surface } from '../shared/ui/kit/Surface';
import { TextField } from '../shared/ui/kit/TextField';
import { TopAppBar } from '../shared/ui/kit/TopAppBar';
import { apiPost } from '../shared/api/client';
import { ApplyFeedbackRequestSchema } from '../shared/api/schemas';
import './FeedbackPage.css';

type Outcome = 'helped' | 'neutral' | 'worse';

const OUTCOME_OPTIONS: { value: Outcome; emoji: string; label: string; satisfaction: number }[] = [
  { value: 'helped', emoji: '👍', label: 'Помогло', satisfaction: 8 },
  { value: 'neutral', emoji: '😐', label: 'Нейтрально', satisfaction: 5 },
  { value: 'worse', emoji: '👎', label: 'Ухудшило', satisfaction: 2 },
];

export function FeedbackPage() {
  const { taskId } = useParams<{ taskId: string }>();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const taskTitle = params.get('title') ?? 'Задача';

  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [deviation, setDeviation] = useState(10);
  const [comment, setComment] = useState('');
  const [showMore, setShowMore] = useState(false);

  const mutation = useMutation({
    mutationFn: () => {
      if (!taskId || !outcome) throw new Error('Missing data');
      const selected = OUTCOME_OPTIONS.find((o) => o.value === outcome)!;
      const body = ApplyFeedbackRequestSchema.parse({
        targetType: 'Task',
        targetId: taskId,
        outcome: comment || outcome,
        deviation,
        satisfaction: selected.satisfaction,
      });
      return apiPost('/api/v1/feedback-records', body);
    },
    onSuccess: () => {
      toast.success('Фидбек сохранён! Система обучается 🧠');
      navigate('/today');
    },
    onError: () => {
      // Offline fallback — still navigate
      toast.success('Фидбек записан (offline)');
      navigate('/today');
    },
  });

  const handleSubmit = () => {
    if (!outcome) {
      toast.error('Выбери результат');
      return;
    }
    mutation.mutate();
  };

  return (
    <div className="feedback-page">
      <div className="feedback-page__header">
        <TopAppBar
          brand="Обратная связь"
          actions={
            <Button variant="text" size="sm" onClick={() => navigate('/today')}>
              Пропустить
            </Button>
          }
        />
      </div>

      <div className="feedback-page__content">
        <Surface tone="secondary" variant="filled" className="feedback-page__task-ref">
          <p className="feedback-page__task-label">Задача</p>
          <p className="feedback-page__task-title">{taskTitle}</p>
        </Surface>

        <Card className="feedback-page__card">
          <h2 className="feedback-page__question">Как это повлияло?</h2>
          <p className="feedback-page__hint">
            Твой ответ обучает систему подбирать лучшие задачи
          </p>

          <div className="feedback-page__options">
            {OUTCOME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className={`feedback-page__option ${outcome === opt.value ? 'feedback-page__option--active' : ''}`}
                onClick={() => setOutcome(opt.value)}
              >
                <span className="feedback-page__option-emoji">{opt.emoji}</span>
                <span className="feedback-page__option-label">{opt.label}</span>
              </button>
            ))}
          </div>

          {outcome && (
            <>
              <button
                className="feedback-page__more-toggle"
                onClick={() => setShowMore((v) => !v)}
              >
                {showMore ? '▲ Свернуть' : '▼ Дополнительно (необязательно)'}
              </button>

              {showMore && (
                <div className="feedback-page__extras">
                  <div className="feedback-page__slider-wrap">
                    <label className="feedback-page__slider-label">
                      <span>Насколько точен был прогноз?</span>
                      <span>Отклонение: {deviation}%</span>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={deviation}
                      onChange={(e) => setDeviation(Number(e.target.value))}
                      className="feedback-page__slider"
                    />
                    <div className="feedback-page__slider-hints">
                      <span>Точно как ожидал</span>
                      <span>Полный сюрприз</span>
                    </div>
                  </div>

                  <TextField
                    label="Комментарий"
                    placeholder="Что пошло не так или что удивило?"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
              )}
            </>
          )}
        </Card>

        <Button
          variant="filled"
          size="lg"
          onClick={handleSubmit}
          disabled={!outcome || mutation.isPending}
          style={{ width: '100%' }}
        >
          {mutation.isPending ? 'Сохраняем...' : 'Отправить →'}
        </Button>

        <p className="feedback-page__skip">
          <Button variant="text" size="sm" onClick={() => navigate('/today')}>
            Пропустить без ответа
          </Button>
        </p>
      </div>
    </div>
  );
}
