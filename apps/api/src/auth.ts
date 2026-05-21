import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserRole, User } from '@forge/shared';

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'forge_super_access_secret_102938';
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'forge_super_refresh_secret_098765';

// Mock DB of Refresh Tokens to implement rotation
const activeRefreshTokens = new Set<string>();

// Audit log helper
export function auditLog(userId: string, action: string, details: string) {
  console.log(`[AUDIT LOG] [${new Date().toISOString()}] User: ${userId} | Action: ${action} | Details: ${details}`);
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: UserRole;
  };
}

// Generate Token pair
export function generateTokens(user: { id: string; email: string; role: UserRole }) {
  const accessToken = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    ACCESS_SECRET,
    { expiresIn: '15m' }
  );

  const refreshToken = jwt.sign(
    { id: user.id, email: user.email },
    REFRESH_SECRET,
    { expiresIn: '7d' }
  );

  activeRefreshTokens.add(refreshToken);
  return { accessToken, refreshToken };
}

// Auth Middleware verifying Access Token
export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing token authentication credentials' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, ACCESS_SECRET) as any;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired access token' });
  }
}

// RBAC check middleware builder
export function requireRole(allowedRoles: UserRole[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized credentials' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: `Forbidden: role ${req.user.role} does not possess permissions` });
    }

    next();
  };
}

// Token Rotation Endpoint Handler
export function rotateToken(req: Request, res: Response) {
  const { refreshToken } = req.body;
  if (!refreshToken || !activeRefreshTokens.has(refreshToken)) {
    return res.status(403).json({ error: 'Invalid refresh session' });
  }

  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET) as any;
    
    // Revoke old token
    activeRefreshTokens.delete(refreshToken);

    // Create new pair
    const tokens = generateTokens({
      id: decoded.id,
      email: decoded.email,
      role: 'CREATOR' // default/resolved from db
    });

    auditLog(decoded.id, 'REFRESH_TOKEN_ROTATION', 'Successfully rotated session keys.');
    return res.json(tokens);
  } catch (err) {
    activeRefreshTokens.delete(refreshToken);
    return res.status(403).json({ error: 'Refresh token expired' });
  }
}
