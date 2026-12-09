import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
  const header = req.headers.authorization;
  const match = typeof header === 'string' && /^Bearer[ ]+(\S+)$/i.exec(header);
  if (!match) return res.status(401).json({ error: 'No token provided.' });
  try {
    req.user = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
  return next();
}
