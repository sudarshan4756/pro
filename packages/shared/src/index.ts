// User & Team Authentication
export type UserRole = 'ADMIN' | 'CREATOR' | 'MEMBER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  id: string;
  name: string;
  ownerId: string;
  members: TeamMember[];
  invites: TeamInvite[];
}

export interface TeamMember {
  userId: string;
  user: User;
  joinedAt: string;
  role: UserRole;
}

export interface TeamInvite {
  id: string;
  email: string;
  role: UserRole;
  invitedBy: string;
  expiresAt: string;
}

// Project & Scaffolding Model
export interface GeneratedPage {
  name: string;
  path: string;
  content: string; // The generated TypeScript/JSX source code
  components: string[];
}

export interface GeneratedComponent {
  name: string;
  content: string; // React component code
  type: 'layout' | 'form' | 'table' | 'chart' | 'display' | 'button';
}

export interface ProjectSchema {
  tables: {
    name: string;
    columns: { name: string; type: string; isPrimary?: boolean; isNullable?: boolean; isUnique?: boolean }[];
    relations?: { from: string; to: string; type: 'one-to-many' | 'one-to-one' | 'many-to-many' }[];
  }[];
}

export interface ProjectPlan {
  projectId: string;
  idea: string;
  title: string;
  description: string;
  projectType: 'website' | 'web-app' | 'mobile-app' | 'fullstack-saas';
  techStack: {
    frontend: string;
    backend: string;
    database: string;
    styling: string;
  };
  features: string[];
  pages: { name: string; route: string; description: string }[];
  apis: { method: 'GET' | 'POST' | 'PUT' | 'DELETE'; path: string; description: string }[];
  schema: ProjectSchema;
}

export interface ProjectCodebase {
  pages: GeneratedPage[];
  components: GeneratedComponent[];
  backendRoutes: { path: string; method: string; content: string }[];
  databaseSchema: string; // SQL, Prisma, or Mongo schemas
  mobileScreens?: { name: string; content: string }[];
  dockerfile: string;
  packageJson: string;
}

export interface Project {
  id: string;
  teamId: string;
  creatorId: string;
  title: string;
  prompt: string;
  status: 'planning' | 'generating' | 'testing' | 'deploying' | 'completed' | 'failed';
  plan?: ProjectPlan;
  codebase?: ProjectCodebase;
  createdAt: string;
  updatedAt: string;
}

// Agent Log System
export interface AgentLog {
  id: string;
  projectId: string;
  agentName: 'Planner' | 'UI Designer' | 'Frontend' | 'Backend' | 'Database' | 'Security' | 'Testing' | 'DevOps' | 'Mobile' | 'Deployment';
  status: 'running' | 'completed' | 'failed' | 'idle';
  message: string;
  timestamp: string;
  outputPreview?: string;
}

// Deployment Engine
export interface Deployment {
  id: string;
  projectId: string;
  status: 'queued' | 'building' | 'deploying' | 'live' | 'failed';
  logs: string[];
  liveUrl?: string;
  zipUrl?: string;
  githubUrl?: string;
  apkUrl?: string;
  createdAt: string;
}

// Billing Limits
export interface BillingSubscription {
  id: string;
  userId: string;
  plan: 'FREE' | 'PRO' | 'TEAM' | 'ENTERPRISE';
  status: 'active' | 'canceled' | 'past_due';
  currentPeriodEnd: string;
  stripeSubscriptionId?: string;
}

export const BILLING_LIMITS = {
  FREE: { projectsLimit: 2, teamMembersLimit: 1, customDomain: false, agentTokensMonth: 50000 },
  PRO: { projectsLimit: 20, teamMembersLimit: 3, customDomain: true, agentTokensMonth: 500000 },
  TEAM: { projectsLimit: 100, teamMembersLimit: 10, customDomain: true, agentTokensMonth: 2000000 },
  ENTERPRISE: { projectsLimit: 9999, teamMembersLimit: 99, customDomain: true, agentTokensMonth: 99999999 },
};
