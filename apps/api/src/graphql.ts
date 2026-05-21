import { gql } from 'apollo-server-express';

// Define GraphQL Schema
export const typeDefs = gql`
  type Project {
    id: ID!
    title: String!
    prompt: String!
    status: String!
    createdAt: String!
  }

  type Query {
    projects: [Project!]!
    project(id: ID!): Project
  }

  type Mutation {
    createProject(title: String!, prompt: String!): Project!
    deleteProject(id: ID!): Boolean!
  }
`;

// In-Memory mock DB representing Prisma backend fallback
const mockProjects = [
  { id: '1', title: 'FitSync Tracker App', prompt: 'Workout health logger React app', status: 'completed', createdAt: '2026-05-20' },
  { id: '2', title: 'Home Decor Showcase', prompt: 'Showcase shop website', status: 'completed', createdAt: '2026-05-21' }
];

export const resolvers = {
  Query: {
    projects: () => mockProjects,
    project: (_: any, { id }: { id: string }) => mockProjects.find(p => p.id === id),
  },
  Mutation: {
    createProject: (_: any, { title, prompt }: { title: string; prompt: string }) => {
      const newProj = {
        id: String(mockProjects.length + 1),
        title,
        prompt,
        status: 'planning',
        createdAt: new Date().toISOString().split('T')[0]
      };
      mockProjects.unshift(newProj);
      return newProj;
    },
    deleteProject: (_: any, { id }: { id: string }) => {
      const idx = mockProjects.findIndex(p => p.id === id);
      if (idx !== -1) {
        mockProjects.splice(idx, 1);
        return true;
      }
      return false;
    }
  }
};
