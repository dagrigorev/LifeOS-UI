import type {
  DashboardResponse,
  FeedbackSummary,
  InsightsResponse,
  TodayCockpitResponse,
  WeeklyReviewResponse,
} from './schemas';

export const MOCK_DASHBOARD: DashboardResponse = {
  userId: '00000000-0000-0000-0000-000000000000',
  generatedAtUtc: new Date().toISOString(),
  currentLifeState: {
    id: '00000000-0000-0000-0000-000000000001',
    userId: '00000000-0000-0000-0000-000000000000',
    energyLevel: 72,
    stressLevel: 35,
    focusLevel: 65,
    effectiveFromUtc: new Date().toISOString(),
    effectiveToUtc: null,
    indicators: [],
  },
  activeGoals: [
    {
      id: '00000000-0000-0000-0000-000000000010',
      userId: '00000000-0000-0000-0000-000000000000',
      domainId: '00000000-0000-0000-0000-000000000100',
      title: 'Усилить форму и восстановление',
      description: 'Больше движения и стабильный сон',
      horizon: 'Quarter',
      priority: 1,
      successCriteria: 'Стабильные тренировки 3 раза в неделю',
      progressPercent: 42,
      status: 'Active',
      plannedStartUtc: new Date().toISOString(),
      plannedEndUtc: new Date(Date.now() + 90 * 86400_000).toISOString(),
    },
  ],
  todayPlan: null,
  latestRecommendation: null,
  adherence: {
    totalActiveGoals: 3,
    goalsOnTrack: 2,
    averageProgressPercent: 46,
    plannedItemsToday: 4,
  },
};

export const MOCK_FEEDBACK_SUMMARY: FeedbackSummary = {
  totalRecords: 14,
  overallFeedbackScore: 0.71,
  averageSatisfaction: 7.2,
  averageDeviation: 18,
  byTargetType: [],
};

export const MOCK_TODAY_COCKPIT: TodayCockpitResponse = {
  userId: '00000000-0000-0000-0000-000000000000',
  generatedAtUtc: new Date().toISOString(),
  currentLifeState: MOCK_DASHBOARD.currentLifeState,
  digitalTwin: {
    calibrationAccuracy: 0.82,
    stateSummary: 'Рабочее состояние с хорошим запасом фокуса',
    behaviorModelDescription: 'Лучше заходит короткий разгон, потом глубокая работа',
    constraintsDescription: 'Плохо переносит хаотичное переключение и позднюю перегрузку',
    narrative: 'Система видит хороший момент для одного заметного действия по ключевой цели и не советует распыляться.',
    risk: 'Если отложить главное действие до вечера, шанс срыва заметно вырастет.',
    opportunity: 'Сейчас есть окно, где можно получить сильный прогресс без перегруза.',
  },
  feedback: {
    totalRecords: 14,
    overallFeedbackScore: 0.71,
    averageSatisfaction: 7.2,
    averageDeviation: 18,
    taskFeedbackCount: 10,
    recommendationFeedbackCount: 4,
  },
  recommendations: [
    {
      taskId: '00000000-0000-0000-0000-000000000020',
      rank: 1,
      title: 'Сделать главный рабочий блок на 35 минут',
      priority: 'High',
      totalScore: 0.87,
      dueAtUtc: new Date(Date.now() + 6 * 3600_000).toISOString(),
      reasonCodes: ['high_goal_impact', 'good_energy_match'],
      explanation: 'Высокий вклад в цель и хороший матч с текущим состоянием.',
      aiExplanation: 'Сейчас у тебя достаточно фокуса для самого ценного шага, и он лучше всего двинет траекторию дня.',
      expectedImpactPercent: 87,
      whyNow: 'Это лучший момент, пока энергия и внимание ещё не рассыпались на мелкие дела.',
      riskNote: 'Если перенести это на поздний вечер, задача может стать существенно тяжелее.',
    },
    {
      taskId: '00000000-0000-0000-0000-000000000021',
      rank: 2,
      title: 'Короткая прогулка для перезагрузки',
      priority: 'Medium',
      totalScore: 0.74,
      dueAtUtc: null,
      reasonCodes: ['low_friction'],
      explanation: 'Низкое трение и поддержка устойчивости.',
      aiExplanation: null,
      expectedImpactPercent: 74,
      whyNow: 'Короткая смена контекста поможет удержать качество следующих действий.',
      riskNote: 'Риск низкий, но эффект зависит от того, не превратится ли пауза в выпадение из ритма.',
    },
  ],
  goals: [
    {
      goalId: '00000000-0000-0000-0000-000000000010',
      title: 'Усилить форму и восстановление',
      progressPercent: 42,
      linkedOpenTaskCount: 2,
      todayContribution: 'Сегодня у цели есть поддерживающие действия, поэтому прогресс может быть ощутимым уже за один день.',
    },
  ],
  adaptation: {
    summary: 'Система уже начала опираться на твой персональный паттерн, а не только на общие правила.',
    calibrationDelta: 0.12,
    feedbackRecordsWindow: 14,
    hasRecentLearning: true,
  },
};

export const MOCK_INSIGHTS: InsightsResponse = {
  userId: '00000000-0000-0000-0000-000000000000',
  generatedAtUtc: new Date().toISOString(),
  metrics: {
    bestFocusWindow: 'Утро',
    overloadRisk: 'Умеренный',
    recommendationUsefulness: 0.71,
    averageDeviation: 18,
    calibrationAccuracy: 0.82,
    signalCountWindow: 28,
    feedbackCountWindow: 14,
  },
  patterns: [
    {
      id: '1',
      title: 'Утро — лучшее окно для сложных шагов',
      description: 'Большинство полезных сигналов и лучшие исходы приходятся на первую половину дня.',
      tone: 'primary',
      evidence: 'Сигналов в окне: 28; feedback: 14.',
    },
    {
      id: '2',
      title: 'Есть риск перегруза вечером',
      description: 'Когда важные действия смещаются слишком поздно, растёт расхождение между ожиданием и фактическим результатом.',
      tone: 'tertiary',
      evidence: 'Среднее отклонение: 18.',
    },
  ],
};

export const MOCK_WEEKLY_REVIEW: WeeklyReviewResponse = {
  userId: '00000000-0000-0000-0000-000000000000',
  generatedAtUtc: new Date().toISOString(),
  periodStartUtc: new Date(Date.now() - 7 * 86400_000).toISOString(),
  periodEndUtc: new Date().toISOString(),
  completedTasks: 12,
  feedbackCount: 14,
  averageSatisfaction: 7.2,
  averageDeviation: 18,
  calibrationAccuracy: 0.82,
  recommendationUsefulness: 0.71,
  whatWorked: [
    'Лучше всего заходили короткие, но значимые действия утром.',
    'Регулярный feedback позволил системе удерживать персонализацию.',
  ],
  whatDidNotWork: [
    'Поздние тяжёлые задачи чаще давали слабый результат.',
  ],
  narrative: 'Неделя была в целом продуктивной: система видела завершённые действия, получала evaluative feedback и лучше попадала в твой контекст.',
  nextAdjustment: 'Сохраняй короткий цикл: главное действие в первой половине дня и feedback сразу после него.',
};
