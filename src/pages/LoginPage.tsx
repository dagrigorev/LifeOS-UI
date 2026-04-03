import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Card } from '../shared/ui/kit/Card';
import { TextField } from '../shared/ui/kit/TextField';
import { Button } from '../shared/ui/kit/Button';
import { TopAppBar } from '../shared/ui/kit/TopAppBar';
import { apiPost } from '../shared/api/client';
import { LoginResponseSchema, type LoginRequest } from '../shared/api/schemas';
import { useSessionStore } from '../app/store/session';
import './AuthPage.css';

export function LoginPage() {
  const navigate = useNavigate();
  const login = useSessionStore((s) => s.login);
  const onboardingCompleted = useSessionStore((s) => s.onboardingCompleted);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const mutation = useMutation({
    mutationFn: (body: LoginRequest) =>
      apiPost('/api/auth/login', body, LoginResponseSchema),
    onSuccess: (data) => {
      if (data.requiresTwoFactor) {
        // Step 1 complete — backend is waiting for a TOTP code.
        // Pass email via router state so TwoFactorPage knows who to verify.
        navigate('/2fa', { state: { email } });
        return;
      }
      if (!data.accessToken || !data.userId) {
        toast.error('Неверный ответ сервера');
        return;
      }
      login({
        userId: data.userId,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? '',
      });
      toast.success('Добро пожаловать!');
      navigate(onboardingCompleted ? '/today' : '/onboarding');
    },
    onError: () => {
      toast.error('Неверный email или пароль');
    },
  });

  const handleSubmit = () => {
    if (!email || !password) {
      toast.error('Заполните все поля');
      return;
    }
    mutation.mutate({ email, password });
  };

  return (
    <div className="auth-page">
      <div className="auth-page__header">
        <TopAppBar brand="LifeOS" />
      </div>

      <div className="auth-page__content">
        <div className="auth-page__brand">
          <div className="auth-page__logo" />
          <h1 className="auth-page__title">Войти</h1>
          <p className="auth-page__sub">Система управления жизнью</p>
        </div>

        <Card className="auth-page__card">
          <TextField
            label="Email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <TextField
            label="Пароль"
            type="password"
            name="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <Button
            variant="filled"
            size="lg"
            onClick={handleSubmit}
            disabled={mutation.isPending}
            style={{ width: '100%', marginTop: 20 }}
          >
            {mutation.isPending ? 'Входим...' : 'Войти'}
          </Button>

          <p className="auth-page__switch">
            Нет аккаунта?{' '}
            <Link to="/register" className="auth-page__link">
              Зарегистрироваться
            </Link>
          </p>
        </Card>

        <p className="auth-page__demo-hint">
          Для демо: demo@example.com
          <br />    
          Пароль — MyPassword123!
        </p>
      </div>
    </div>
  );
}
