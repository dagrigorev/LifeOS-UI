import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Card } from '../shared/ui/kit/Card';
import { TextField } from '../shared/ui/kit/TextField';
import { Button } from '../shared/ui/kit/Button';
import { TopAppBar } from '../shared/ui/kit/TopAppBar';
import { apiPost } from '../shared/api/client';
import { type RegisterRequest } from '../shared/api/schemas';
import './AuthPage.css';

export function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });

  const mutation = useMutation({
    mutationFn: (body: RegisterRequest) =>
      apiPost('/api/auth/register', body),
    onSuccess: () => {
      toast.success('Аккаунт создан! Теперь войдите.');
      navigate('/login');
    },
    onError: () => {
      toast.error('Ошибка регистрации. Возможно, email уже занят.');
    },
  });

  const handleSubmit = () => {
    if (!form.email || !form.password || !form.firstName) {
      toast.error('Заполните обязательные поля');
      return;
    }
    mutation.mutate({
      ...form,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      locale: navigator.language,
    });
  };

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="auth-page">
      <div className="auth-page__header">
        <TopAppBar brand="LifeOS" />
      </div>

      <div className="auth-page__content">
        <div className="auth-page__brand">
          <div className="auth-page__logo" />
          <h1 className="auth-page__title">Регистрация</h1>
          <p className="auth-page__sub">Создайте аккаунт LifeOS</p>
        </div>

        <Card className="auth-page__card">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <TextField
              label="Имя *"
              name="firstName"
              placeholder="Иван"
              value={form.firstName}
              onChange={set('firstName')}
            />
            <TextField
              label="Фамилия"
              name="lastName"
              placeholder="Иванов"
              value={form.lastName}
              onChange={set('lastName')}
            />
          </div>
          <TextField
            label="Email *"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={set('email')}
          />
          <TextField
            label="Пароль * (мин. 6 символов)"
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={set('password')}
          />
          <Button
            variant="filled"
            size="lg"
            onClick={handleSubmit}
            disabled={mutation.isPending}
            style={{ width: '100%', marginTop: 20 }}
          >
            {mutation.isPending ? 'Создаём...' : 'Создать аккаунт'}
          </Button>

          <p className="auth-page__switch">
            Уже есть аккаунт?{' '}
            <Link to="/login" className="auth-page__link">
              Войти
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
