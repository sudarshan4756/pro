import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { WebSocketServer, WebSocket } from 'ws';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs, resolvers } from './graphql';
import { requireAuth, rotateToken, generateTokens, auditLog } from './auth';

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5000;

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: false // disable standard to allow graphql sandbox playing easily
}));
app.use(cors());
app.use(express.json());

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: 'Too many requests from this client IP. Rate limit triggered.' }
});
app.use('/api/', limiter);

// REST Authentication Endpoints
app.post('/api/auth/register', (req, res) => {
  const { email, password, name, role } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and secret password fields required' });
  }
  
  const mockUser = {
    id: `usr_${Date.now()}`,
    email,
    name: name || 'Builder Engineer',
    role: role || 'CREATOR'
  };

  const tokens = generateTokens(mockUser);
  auditLog(mockUser.id, 'USER_REGISTERED', `Created account with role ${mockUser.role}`);
  
  return res.json({
    user: mockUser,
    ...tokens
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  // Mock valid credential resolution
  const mockUser = {
    id: 'usr_1',
    email,
    name: 'Demo Engineer',
    role: 'CREATOR' as const
  };

  const tokens = generateTokens(mockUser);
  auditLog(mockUser.id, 'USER_LOGGED_IN', 'Successfully authorized via REST credentials');
  
  return res.json({
    user: mockUser,
    ...tokens
  });
});

app.post('/api/auth/refresh', rotateToken);

// Sample Projects CRUD REST API
app.get('/api/projects', (req, res) => {
  return res.json([
    { id: '1', title: 'FitSync Tracker', status: 'completed' },
    { id: '2', title: 'Decor Showroom', status: 'completed' }
  ]);
});

// WEBSOCKET LOG STREAM SERVICE
const wss = new WebSocketServer({ server });

wss.on('connection', (ws: WebSocket) => {
  console.log('[WEBSOCKET] Developer dashboard client connected to log socket.');
  
  ws.on('message', (message: string) => {
    try {
      const data = JSON.parse(message);
      if (data.action === 'trigger_generation') {
        const projectId = data.projectId || 'proj_1';
        triggerAgentFlowLogs(ws, projectId);
      }
    } catch (e) {
      ws.send(JSON.stringify({ error: 'Invalid JSON payload parsed' }));
    }
  });

  ws.on('close', () => {
    console.log('[WEBSOCKET] Client disconnected.');
  });
});

// Simulates agents log firing down the websocket connection
function triggerAgentFlowLogs(ws: WebSocket, projectId: string) {
  const agents = [
    { name: 'Planner', message: 'Analyzing project specs, building site structure layout...' },
    { name: 'UI Designer', message: 'Synthesizing dark colors HSL tokens and fonts...' },
    { name: 'Frontend', message: 'Creating React pages, linking zustand state store...' },
    { name: 'Database', message: 'Generating prisma schema entities, relations and indexing SQL...' },
    { name: 'Backend', message: 'Writing Express routes and GraphQL root resolvers...' },
    { name: 'Testing', message: 'Running Jest test framework. All tests passed.' },
    { name: 'DevOps', message: 'Configuring Docker cluster specs and Kubernetes manifests...' },
    { name: 'Deployment', message: 'Exporting codebase zip. Activating Vercel live server...' }
  ];

  let currentIdx = 0;
  
  const timer = setInterval(() => {
    if (currentIdx < agents.length) {
      ws.send(JSON.stringify({
        type: 'AGENT_LOG',
        projectId,
        agentName: agents[currentIdx].name,
        message: agents[currentIdx].message,
        timestamp: new Date().toISOString(),
        status: 'running'
      }));
      currentIdx++;
    } else {
      clearInterval(timer);
      ws.send(JSON.stringify({
        type: 'BUILD_COMPLETED',
        projectId,
        liveUrl: 'https://generated-app-sandbox.forge.ai',
        zipUrl: 'https://storage.forge.ai/exports/forge-project-export.zip',
        status: 'live'
      }));
    }
  }, 1000);
}

// Apollo GraphQL mount wrapper
async function startApolloServer() {
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      // Return authentication status in context
      return { req };
    }
  });

  await apolloServer.start();
  apolloServer.applyMiddleware({ app: app as any, path: '/graphql' });
  console.log(`[GRAPHQL] Apollo sandbox bound to /graphql path`);
}

startApolloServer().then(() => {
  server.listen(PORT, () => {
    console.log(`[API SERVER] Running on port ${PORT}`);
  });
});
