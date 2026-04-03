import { z } from 'zod';

// ─── Auth ────────────────────────────────────────────────────────────────────

export const LoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const RegisterRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  timeZone: z.string().optional(),
  locale: z.string().optional(),
});
export type RegisterRequest = z.infer<typeof RegisterRequestSchema>;

export const LoginResponseSchema = z.object({
  requiresTwoFactor: z.boolean(),
  accessToken: z.string().nullable().optional(),
  refreshToken: z.string().nullable().optional(),
  expiresAt: z.string().nullable().optional(),
  userId: z.string().uuid().nullable().optional(),
});
export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const TokenPairResponseSchema = z.object({
  accessToken: z.string().nullable().optional(),
  refreshToken: z.string().nullable().optional(),
  expiresAt: z.string(),
  userId: z.string().uuid(),
});
export type TokenPairResponse = z.infer<typeof TokenPairResponseSchema>;

// ─── Life State ──────────────────────────────────────────────────────────────

export const DomainIndicatorSchema = z.object({
  domainId: z.string().uuid(),
  name: z.string().nullable().optional(),
  score: z.number(),
});

export const LifeStateResponseSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  energyLevel: z.number().int(),
  stressLevel: z.number().int(),
  focusLevel: z.number().int(),
  effectiveFromUtc: z.string(),
  effectiveToUtc: z.string().nullable().optional(),
  indicators: z.array(DomainIndicatorSchema).nullable().optional(),
});
export type LifeStateResponse = z.infer<typeof LifeStateResponseSchema>;

// ─── Goals ───────────────────────────────────────────────────────────────────

export const GoalDtoSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  domainId: z.string().uuid(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  horizon: z.string().nullable().optional(),
  priority: z.number().int(),
  successCriteria: z.string().nullable().optional(),
  progressPercent: z.number(),
  status: z.string().nullable().optional(),
  plannedStartUtc: z.string(),
  plannedEndUtc: z.string(),
});
export type GoalDto = z.infer<typeof GoalDtoSchema>;

// ─── Tasks ───────────────────────────────────────────────────────────────────

export const TaskDtoSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  goalId: z.string().uuid().nullable().optional(),
  title: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
  priority: z.string().nullable().optional(),
  effortMinutes: z.number().int(),
  energyCost: z.number().int(),
  goalImpactScore: z.number().int(),
  urgencyScore: z.number().int(),
  frictionScore: z.number().int(),
  dueAtUtc: z.string().nullable().optional(),
  scheduledAtUtc: z.string().nullable().optional(),
  completedAtUtc: z.string().nullable().optional(),
});
export type TaskDto = z.infer<typeof TaskDtoSchema>;

// ─── Recommendations ─────────────────────────────────────────────────────────

export const EngineWeightsDtoSchema = z.object({
  goalImpact: z.number().optional(),
  urgency: z.number().optional(),
  energyMatch: z.number().optional(),
  feedbackScore: z.number().optional(),
  friction: z.number().optional(),
});

export const RankedTaskDtoSchema = z.object({
  task: TaskDtoSchema,
  compositeScore: z.number(),
  goalImpactScore: z.number(),
  urgencyScore: z.number(),
  energyMatchScore: z.number().optional(),
  feedbackScore: z.number().optional(),
  frictionScore: z.number().optional(),
  reasonCodes: z.array(z.string()).nullable().optional(),
  rank: z.number().int(),
});
export type RankedTaskDto = z.infer<typeof RankedTaskDtoSchema>;

export const DailyRecommendationDtoSchema = z.object({
  userId: z.string().uuid(),
  date: z.string(),
  engineVersion: z.string().nullable().optional(),
  weights: EngineWeightsDtoSchema.optional(),
  rankedTasks: z.array(RankedTaskDtoSchema).nullable().optional(),
  totalCandidates: z.number().int(),
  excludedCount: z.number().int(),
  generatedAtUtc: z.string(),
});
export type DailyRecommendationDto = z.infer<typeof DailyRecommendationDtoSchema>;

// ─── Feedback ────────────────────────────────────────────────────────────────

export const ApplyFeedbackRequestSchema = z.object({
  targetType: z.string().max(50),
  targetId: z.string().uuid(),
  outcome: z.string().max(2000),
  deviation: z.number().min(0).max(100).optional(),
  satisfaction: z.number().int().min(1).max(10).optional(),
});
export type ApplyFeedbackRequest = z.infer<typeof ApplyFeedbackRequestSchema>;

// ─── Dashboard ───────────────────────────────────────────────────────────────

export const AdherenceSummarySchema = z.object({
  completedCount: z.number().int().optional(),
  plannedCount: z.number().int().optional(),
  adherencePercent: z.number().optional(),
  periodDays: z.number().int().optional(),
}).passthrough();

export const RecommendationDtoSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().nullable().optional(),
  explanation: z.string().nullable().optional(),
  expectedValue: z.number().optional(),
}).passthrough();

export const PlanDtoSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
}).passthrough();

export const DashboardResponseSchema = z.object({
  userId: z.string().uuid(),
  generatedAtUtc: z.string(),
  currentLifeState: LifeStateResponseSchema.nullable().optional(),
  activeGoals: z.array(GoalDtoSchema).nullable().optional(),
  todayPlan: PlanDtoSchema.nullable().optional(),
  latestRecommendation: RecommendationDtoSchema.nullable().optional(),
  adherence: AdherenceSummarySchema.nullable().optional(),
});
export type DashboardResponse = z.infer<typeof DashboardResponseSchema>;

// ─── Signals (for Insights) ──────────────────────────────────────────────────

export const SignalDtoSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  type: z.string().nullable().optional(),
  value: z.number().optional(),
  label: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  recordedAtUtc: z.string(),
}).passthrough();
export type SignalDto = z.infer<typeof SignalDtoSchema>;

// ─── Two-Factor Auth ─────────────────────────────────────────────────────────

export const TwoFactorVerifyRequestSchema = z.object({
  email: z.string().email(),
  code: z.string().min(4).max(8),
});
export type TwoFactorVerifyRequest = z.infer<typeof TwoFactorVerifyRequestSchema>;

export const Setup2FaResponseSchema = z.object({
  otpauthUri: z.string().nullable().optional(),
  manualEntryKey: z.string().nullable().optional(),
}).passthrough();
export type Setup2FaResponse = z.infer<typeof Setup2FaResponseSchema>;

export const Setup2FaRequestSchema = z.object({
  code: z.string().min(4).max(8),
});
export type Setup2FaRequest = z.infer<typeof Setup2FaRequestSchema>;

export const Disable2FaRequestSchema = z.object({
  password: z.string().min(1),
});
export type Disable2FaRequest = z.infer<typeof Disable2FaRequestSchema>;

// ─── Signals (for Insights) ──────────────────────────────────────────────────

export const FeedbackSummarySchema = z.object({
  targetId: z.string().uuid().optional(),
  avgSatisfaction: z.number().optional(),
  avgDeviation: z.number().optional(),
  feedbackCount: z.number().int().optional(),
}).passthrough();
export type FeedbackSummary = z.infer<typeof FeedbackSummarySchema>;
