import { z } from 'zod';

export const LoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const RegisterRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().optional().nullable(),
  timeZone: z.string().optional().nullable(),
  locale: z.string().optional().nullable(),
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

export const DomainIndicatorSchema = z.object({
  name: z.string(),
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

export const GoalDtoSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  domainId: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable().optional(),
  horizon: z.string(),
  priority: z.number().int(),
  successCriteria: z.string(),
  progressPercent: z.number(),
  status: z.string(),
  plannedStartUtc: z.string(),
  plannedEndUtc: z.string(),
});
export type GoalDto = z.infer<typeof GoalDtoSchema>;

export const TaskDtoSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  goalId: z.string().uuid().nullable().optional(),
  title: z.string(),
  notes: z.string().nullable().optional(),
  status: z.string(),
  priority: z.string(),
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

export const RecommendationDtoSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  type: z.string(),
  title: z.string(),
  reasoningSummary: z.string(),
  expectedValue: z.number(),
  status: z.string(),
  createdAtUtc: z.string(),
});
export type RecommendationDto = z.infer<typeof RecommendationDtoSchema>;

export const PlanItemDtoSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  startUtc: z.string(),
  endUtc: z.string(),
  durationMinutes: z.number().int(),
});

export const PlanDtoSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  scope: z.string(),
  startUtc: z.string(),
  endUtc: z.string(),
  status: z.string(),
  availableMinutes: z.number().int(),
  items: z.array(PlanItemDtoSchema),
  notes: z.string().nullable().optional(),
});
export type PlanDto = z.infer<typeof PlanDtoSchema>;

export const AdherenceSummarySchema = z.object({
  totalActiveGoals: z.number().int(),
  goalsOnTrack: z.number().int(),
  averageProgressPercent: z.number(),
  plannedItemsToday: z.number().int(),
});

export const DashboardResponseSchema = z.object({
  userId: z.string().uuid(),
  generatedAtUtc: z.string(),
  currentLifeState: LifeStateResponseSchema.nullable().optional(),
  activeGoals: z.array(GoalDtoSchema),
  todayPlan: PlanDtoSchema.nullable().optional(),
  latestRecommendation: RecommendationDtoSchema.nullable().optional(),
  adherence: AdherenceSummarySchema,
});
export type DashboardResponse = z.infer<typeof DashboardResponseSchema>;

export const AiExplanationArtifactSchema = z.object({
  text: z.string(),
  origin: z.string(),
  provider: z.string().nullable().optional(),
  model: z.string().nullable().optional(),
}).passthrough();

export const ScoreBreakdownDtoSchema = z.object({
  goalImpact: z.number(),
  urgency: z.number(),
  energyMatch: z.number(),
  feedbackScore: z.number(),
  friction: z.number(),
});

export const RankedTaskDtoSchema = z.object({
  rank: z.number().int(),
  taskId: z.string().uuid(),
  title: z.string(),
  totalScore: z.number(),
  scoreBreakdown: ScoreBreakdownDtoSchema,
  reasonCodes: z.array(z.string()),
  explanation: z.string(),
  dueAtUtc: z.string().nullable().optional(),
  priority: z.string(),
  aiExplanation: AiExplanationArtifactSchema.nullable().optional(),
});
export type RankedTaskDto = z.infer<typeof RankedTaskDtoSchema>;

export const EngineWeightsDtoSchema = z.object({
  goalImpact: z.number(),
  urgency: z.number(),
  energyMatch: z.number(),
  feedbackScore: z.number(),
  friction: z.number(),
});

export const DailyRecommendationDtoSchema = z.object({
  userId: z.string().uuid(),
  date: z.string(),
  engineVersion: z.string(),
  weights: EngineWeightsDtoSchema,
  rankedTasks: z.array(RankedTaskDtoSchema),
  totalCandidates: z.number().int(),
  excludedCount: z.number().int(),
  generatedAtUtc: z.string(),
});
export type DailyRecommendationDto = z.infer<typeof DailyRecommendationDtoSchema>;

export const ApplyFeedbackRequestSchema = z.object({
  targetType: z.string().max(50),
  targetId: z.string().uuid(),
  outcome: z.string().max(2000),
  deviation: z.number().min(0).max(100).optional(),
  satisfaction: z.number().int().min(1).max(10).optional(),
});
export type ApplyFeedbackRequest = z.infer<typeof ApplyFeedbackRequestSchema>;

export const FeedbackByTargetTypeSchema = z.object({
  targetType: z.string(),
  count: z.number().int(),
  feedbackScore: z.number(),
  averageSatisfaction: z.number(),
});

export const FeedbackSummarySchema = z.object({
  userId: z.string().uuid().optional(),
  totalRecords: z.number().int().optional(),
  overallFeedbackScore: z.number().optional(),
  averageSatisfaction: z.number().optional(),
  averageDeviation: z.number().optional(),
  windowStartUtc: z.string().optional(),
  windowEndUtc: z.string().optional(),
  byTargetType: z.array(FeedbackByTargetTypeSchema).optional(),
}).passthrough();
export type FeedbackSummary = z.infer<typeof FeedbackSummarySchema>;

export const DigitalTwinCardSchema = z.object({
  calibrationAccuracy: z.number(),
  stateSummary: z.string(),
  behaviorModelDescription: z.string(),
  constraintsDescription: z.string(),
  narrative: z.string(),
  risk: z.string(),
  opportunity: z.string(),
});

export const FeedbackLoopSummaryResponseSchema = z.object({
  totalRecords: z.number().int(),
  overallFeedbackScore: z.number(),
  averageSatisfaction: z.number(),
  averageDeviation: z.number(),
  taskFeedbackCount: z.number().int(),
  recommendationFeedbackCount: z.number().int(),
});

export const CockpitRecommendationResponseSchema = z.object({
  taskId: z.string().uuid(),
  rank: z.number().int(),
  title: z.string(),
  priority: z.string(),
  totalScore: z.number(),
  dueAtUtc: z.string().nullable().optional(),
  reasonCodes: z.array(z.string()),
  explanation: z.string(),
  aiExplanation: z.string().nullable().optional(),
  expectedImpactPercent: z.number(),
  whyNow: z.string(),
  riskNote: z.string(),
});
export type CockpitRecommendation = z.infer<typeof CockpitRecommendationResponseSchema>;

export const GoalTrajectoryResponseSchema = z.object({
  goalId: z.string().uuid(),
  title: z.string(),
  progressPercent: z.number(),
  linkedOpenTaskCount: z.number().int(),
  todayContribution: z.string(),
});

export const AdaptationSnapshotResponseSchema = z.object({
  summary: z.string(),
  calibrationDelta: z.number().nullable().optional(),
  feedbackRecordsWindow: z.number().int(),
  hasRecentLearning: z.boolean(),
});

export const TodayCockpitResponseSchema = z.object({
  userId: z.string().uuid(),
  generatedAtUtc: z.string(),
  currentLifeState: LifeStateResponseSchema.nullable().optional(),
  digitalTwin: DigitalTwinCardSchema.nullable().optional(),
  feedback: FeedbackLoopSummaryResponseSchema,
  recommendations: z.array(CockpitRecommendationResponseSchema),
  goals: z.array(GoalTrajectoryResponseSchema),
  adaptation: AdaptationSnapshotResponseSchema,
});
export type TodayCockpitResponse = z.infer<typeof TodayCockpitResponseSchema>;

export const InsightsMetricsResponseSchema = z.object({
  bestFocusWindow: z.string(),
  overloadRisk: z.string(),
  recommendationUsefulness: z.number(),
  averageDeviation: z.number(),
  calibrationAccuracy: z.number().nullable().optional(),
  signalCountWindow: z.number().int(),
  feedbackCountWindow: z.number().int(),
});

export const InsightPatternResponseSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  tone: z.string(),
  evidence: z.string(),
});

export const InsightsResponseSchema = z.object({
  userId: z.string().uuid(),
  generatedAtUtc: z.string(),
  metrics: InsightsMetricsResponseSchema,
  patterns: z.array(InsightPatternResponseSchema),
});
export type InsightsResponse = z.infer<typeof InsightsResponseSchema>;

export const WeeklyReviewResponseSchema = z.object({
  userId: z.string().uuid(),
  generatedAtUtc: z.string(),
  periodStartUtc: z.string(),
  periodEndUtc: z.string(),
  completedTasks: z.number().int(),
  feedbackCount: z.number().int(),
  averageSatisfaction: z.number(),
  averageDeviation: z.number(),
  calibrationAccuracy: z.number().nullable().optional(),
  recommendationUsefulness: z.number(),
  whatWorked: z.array(z.string()),
  whatDidNotWork: z.array(z.string()),
  narrative: z.string(),
  nextAdjustment: z.string(),
});
export type WeeklyReviewResponse = z.infer<typeof WeeklyReviewResponseSchema>;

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
