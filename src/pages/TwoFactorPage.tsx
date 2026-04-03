import { useRef, useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Card } from '../shared/ui/kit/Card';
import { Button } from '../shared/ui/kit/Button';
import { Surface } from '../shared/ui/kit/Surface';
import { TopAppBar } from '../shared/ui/kit/TopAppBar';
import { apiPost } from '../shared/api/client';
import { TokenPairResponseSchema, type TwoFactorVerifyRequest } from '../shared/api/schemas';
import { useSessionStore } from '../app/store/session';
import './TwoFactorPage.css';

// The 2FA page receives `email` via router location.state set by LoginPage.
// If someone navigates here directly without going through login first, we
// redirect them back to /login.
interface LocationState {
  email?: string;
}

const CODE_LENGTH = 6;

export function TwoFactorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;
  const email = state?.email ?? '';

  const login = useSessionStore((s) => s.login);
  const onboardingCompleted = useSessionStore((s) => s.onboardingCompleted);

  // Redirect if we landed here without an email in state
  useEffect(() => {
    if (!email) {
      toast.error('Сначала войдите с email и паролем');
      navigate('/login', { replace: true });
    }
  }, [email, navigate]);

  // One controlled string for the 6-digit code
  const [code, setCode] = useState('');
  // Individual input refs for the digit boxes
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const mutation = useMutation({
    mutationFn: (body: TwoFactorVerifyRequest) =>
      apiPost('/api/auth/2fa/verify', body, TokenPairResponseSchema),
    onSuccess: (data) => {
      if (!data.accessToken || !data.userId) {
        toast.error('Неверный ответ сервера');
        return;
      }
      login({
        userId: data.userId,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? '',
      });
      toast.success('Двухфакторная проверка пройдена ✓');
      navigate(onboardingCompleted ? '/today' : '/onboarding', { replace: true });
    },
    onError: () => {
      toast.error('Неверный код. Проверь приложение и попробуй ещё раз.');
      setCode('');
      inputRefs.current[0]?.focus();
    },
  });

  // ── Input handling ────────────────────────────────────────────────────────

  function handleDigitInput(idx: number, value: string) {
    // Accept paste of full code into any box
    const sanitized = value.replace(/\D/g, '').slice(0, CODE_LENGTH);
    if (sanitized.length > 1) {
      setCode(sanitized.slice(0, CODE_LENGTH));
      const nextIdx = Math.min(CODE_LENGTH - 1, sanitized.length - 1);
      inputRefs.current[nextIdx]?.focus();
      return;
    }
    const char = sanitized[0] ?? '';
    const next = code.split('');
    next[idx] = char;
    const updated = next.join('').slice(0, CODE_LENGTH);
    setCode(updated);
    if (char && idx < CODE_LENGTH - 1) inputRefs.current[idx + 1]?.focus();
  }

  function handleKeyDown(idx: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace') {
      if (code[idx]) {
        const next = code.split('');
        next[idx] = '';
        setCode(next.join(''));
      } else if (idx > 0) {
        inputRefs.current[idx - 1]?.focus();
        const next = code.split('');
        next[idx - 1] = '';
        setCode(next.join(''));
      }
      e.preventDefault();
    }
    if (e.key === 'ArrowLeft' && idx > 0) inputRefs.current[idx - 1]?.focus();
    if (e.key === 'ArrowRight' && idx < CODE_LENGTH - 1) inputRefs.current[idx + 1]?.focus();
  }

  const handleSubmit = () => {
    if (code.length !== CODE_LENGTH) {
      toast.error(`Введи ${CODE_LENGTH}-значный код`);
      return;
    }
    mutation.mutate({ email, code });
  };

  // Auto-submit when all 6 digits are filled
  useEffect(() => {
    if (code.length === CODE_LENGTH && !mutation.isPending) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  if (!email) return null; // redirect in progress

  return (
    <div className="twofa-page">
      <div className="twofa-page__header">
        <TopAppBar brand="LifeOS" />
      </div>

      <div className="twofa-page__content">
        <div className="twofa-page__brand">
          <div className="twofa-page__icon">🔐</div>
          <h1 className="twofa-page__title">Двухфакторная аутентификация</h1>
          <p className="twofa-page__sub">
            Введи код из приложения-аутентификатора
            <br />
            (Google Authenticator, Authy и т.д.)
          </p>
        </div>

        <Surface tone="secondary" variant="filled" className="twofa-page__email-badge">
          <span className="twofa-page__email-label">Аккаунт</span>
          <span className="twofa-page__email-value">{email}</span>
        </Surface>

        <Card className="twofa-page__card">
          {/* Digit boxes */}
          <div className="twofa-page__digits" role="group" aria-label="Код подтверждения">
            {Array.from({ length: CODE_LENGTH }).map((_, idx) => (
              <input
                key={idx}
                ref={(el) => { inputRefs.current[idx] = el; }}
                className={`twofa-page__digit ${code[idx] ? 'twofa-page__digit--filled' : ''} ${mutation.isError ? 'twofa-page__digit--error' : ''}`}
                type="text"
                inputMode="numeric"
                maxLength={CODE_LENGTH} // allow paste
                value={code[idx] ?? ''}
                onChange={(e) => handleDigitInput(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                onFocus={(e) => e.target.select()}
                autoFocus={idx === 0}
                autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                aria-label={`Цифра ${idx + 1}`}
                disabled={mutation.isPending}
              />
            ))}
          </div>

          {mutation.isError && (
            <p className="twofa-page__error-msg">Неверный код — проверь приложение и попробуй снова</p>
          )}

          <Button
            variant="filled"
            size="lg"
            onClick={handleSubmit}
            disabled={code.length !== CODE_LENGTH || mutation.isPending}
            style={{ width: '100%' }}
          >
            {mutation.isPending ? 'Проверяем...' : 'Подтвердить →'}
          </Button>
        </Card>

        <Surface tone="default" variant="filled" className="twofa-page__help">
          <p className="twofa-page__help-title">Нет доступа к приложению?</p>
          <p className="twofa-page__help-body">
            Если ты потерял доступ к аутентификатору, обратись к администратору для
            сброса 2FA. Без кода войти невозможно — это гарантирует безопасность аккаунта.
          </p>
        </Surface>

        <p className="twofa-page__back">
          <Link to="/login" className="twofa-page__back-link">
            ← Вернуться к вводу пароля
          </Link>
        </p>
      </div>
    </div>
  );
}
