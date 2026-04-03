import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Card } from '../shared/ui/kit/Card';
import { Button } from '../shared/ui/kit/Button';
import { SegmentedControl } from '../shared/ui/kit/SegmentedControl';
import { Surface } from '../shared/ui/kit/Surface';
import { useSessionStore } from '../app/store/session';
import { apiPost } from '../shared/api/client';
import './OnboardingPage.css';

type Focus = 'health' | 'work' | 'learning' | 'balance';
type Step = 'focus' | 'time' | 'baseline';

const FOCUS_OPTIONS: { value: Focus; label: string; emoji: string; desc: string }[] = [
  { value: 'health', label: 'Здоровье', emoji: '💪', desc: 'Физическая форма и энергия' },
  { value: 'work', label: 'Карьера', emoji: '🚀', desc: 'Рост и продуктивность' },
  { value: 'learning', label: 'Обучение', emoji: '📚', desc: 'Новые навыки и знания' },
  { value: 'balance', label: 'Баланс', emoji: '⚖️', desc: 'Гармония во всём' },
];

const TIME_OPTIONS = [
  { value: '15', label: '15 мин' },
  { value: '30', label: '30 мин' },
  { value: '60', label: '1 час' },
  { value: '120', label: '2+ часа' },
];

const STEPS: Step[] = ['focus', 'time', 'baseline'];
const STEP_LABELS = ['Фокус', 'Время', 'Состояние'];

export function OnboardingPage() {
  const navigate = useNavigate();
  const { userId, completeOnboarding } = useSessionStore();

  const [stepIdx, setStepIdx] = useState(0);
  const step = STEPS[stepIdx];

  const [focus, setFocus] = useState<Focus>('balance');
  const [timePerDay, setTimePerDay] = useState('30');
  const [stress, setStress] = useState(5);
  const [sleep, setSleep] = useState(7);

  const mutation = useMutation({
    mutationFn: () =>
      apiPost(`/api/v1/users/${userId}/life-state/recompute`, {
        energyLevel: Math.round((sleep / 9) * 100),
        stressLevel: stress * 10,
        focusLevel: Math.round(((10 - stress) / 10) * 80 + 20),
      }),
    onSuccess: () => {
      completeOnboarding();
      toast.success('Профиль настроен! Добро пожаловать 🎉');
      navigate('/today');
    },
    onError: () => {
      // fallback — still complete onboarding
      completeOnboarding();
      toast.success('Добро пожаловать! (offline режим)');
      navigate('/today');
    },
  });

  const next = () => {
    if (stepIdx < STEPS.length - 1) setStepIdx((i) => i + 1);
    else mutation.mutate();
  };
  const back = () => setStepIdx((i) => Math.max(0, i - 1));

  return (
    <div className="onboarding">
      <div className="onboarding__header">
        <div className="onboarding__logo" />
        <h1 className="onboarding__title">Настройка LifeOS</h1>
        <p className="onboarding__sub">Займёт меньше минуты</p>
      </div>

      {/* Step indicator */}
      <div className="onboarding__steps">
        {STEP_LABELS.map((label, idx) => (
          <div
            key={label}
            className={`onboarding__step-dot ${idx === stepIdx ? 'onboarding__step-dot--active' : ''} ${idx < stepIdx ? 'onboarding__step-dot--done' : ''}`}
          >
            <span className="onboarding__step-num">{idx < stepIdx ? '✓' : idx + 1}</span>
            <span className="onboarding__step-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="onboarding__card-wrap">
        {step === 'focus' && (
          <Card className="onboarding__card">
            <h2 className="onboarding__card-title">На чём фокусируемся?</h2>
            <p className="onboarding__card-desc">Выбери главный приоритет прямо сейчас</p>
            <div className="onboarding__focus-grid">
              {FOCUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  className={`onboarding__focus-item ${focus === opt.value ? 'onboarding__focus-item--active' : ''}`}
                  onClick={() => setFocus(opt.value)}
                >
                  <span className="onboarding__focus-emoji">{opt.emoji}</span>
                  <span className="onboarding__focus-label">{opt.label}</span>
                  <span className="onboarding__focus-desc">{opt.desc}</span>
                </button>
              ))}
            </div>
          </Card>
        )}

        {step === 'time' && (
          <Card className="onboarding__card">
            <h2 className="onboarding__card-title">Сколько времени в день?</h2>
            <p className="onboarding__card-desc">На задачи LifeOS в среднем</p>
            <SegmentedControl
              options={TIME_OPTIONS}
              value={timePerDay}
              onChange={setTimePerDay}
            />
            <Surface tone="secondary" variant="filled" className="onboarding__time-hint">
              <p>
                {timePerDay === '15' && '⚡ Микро-сессии — идеально для начала'}
                {timePerDay === '30' && '✅ Золотой стандарт для большинства'}
                {timePerDay === '60' && '🎯 Глубокая работа — серьёзный подход'}
                {timePerDay === '120' && '🔥 Интенсивный режим — максимальный прогресс'}
              </p>
            </Surface>
          </Card>
        )}

        {step === 'baseline' && (
          <Card className="onboarding__card">
            <h2 className="onboarding__card-title">Как ты сейчас?</h2>
            <p className="onboarding__card-desc">Это поможет подобрать подходящие задачи</p>

            <div className="onboarding__slider-wrap">
              <label className="onboarding__slider-label">
                <span>Стресс</span>
                <span className="onboarding__slider-value">{stress}/10</span>
              </label>
              <input
                type="range"
                min={1}
                max={10}
                value={stress}
                onChange={(e) => setStress(Number(e.target.value))}
                className="onboarding__slider"
              />
              <div className="onboarding__slider-hints">
                <span>Спокойно</span>
                <span>Очень стрессово</span>
              </div>
            </div>

            <div className="onboarding__slider-wrap">
              <label className="onboarding__slider-label">
                <span>Сон прошлой ночью</span>
                <span className="onboarding__slider-value">{sleep} ч</span>
              </label>
              <input
                type="range"
                min={3}
                max={10}
                step={0.5}
                value={sleep}
                onChange={(e) => setSleep(Number(e.target.value))}
                className="onboarding__slider"
              />
              <div className="onboarding__slider-hints">
                <span>3 ч</span>
                <span>10 ч</span>
              </div>
            </div>

            <Surface
              tone={stress > 7 ? 'tertiary' : sleep < 5 ? 'tertiary' : 'primary'}
              variant="filled"
              className="onboarding__time-hint"
            >
              <p>
                {stress > 7
                  ? '😮‍💨 Высокий стресс — подберём лёгкие задачи'
                  : sleep < 5
                  ? '😴 Мало сна — сегодня короткие задачи'
                  : '✨ Отличное состояние для работы!'}
              </p>
            </Surface>
          </Card>
        )}
      </div>

      <div className="onboarding__nav">
        {stepIdx > 0 && (
          <Button variant="outlined" onClick={back}>
            ← Назад
          </Button>
        )}
        <Button
          variant="filled"
          onClick={next}
          disabled={mutation.isPending}
          style={{ flex: 1 }}
        >
          {stepIdx < STEPS.length - 1
            ? 'Далее →'
            : mutation.isPending
            ? 'Сохраняем...'
            : 'Начать →'}
        </Button>
      </div>
    </div>
  );
}
