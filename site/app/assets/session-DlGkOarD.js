var e=`import type { NextFunction, Request, Response } from 'express';

// A signed-in member carries a session cookie set by the library's front desk sign-in.
export interface Member {
  id: string;
  volunteer: boolean;
}

declare module 'express-serve-static-core' {
  interface Request {
    member?: Member;
  }
}

export function requireMember(req: Request, res: Response, next: NextFunction) {
  const raw = req.signedCookies?.member;
  if (!raw) return res.status(401).json({ error: 'sign in first' });
  req.member = JSON.parse(raw) as Member;
  next();
}

export function requireVolunteer(req: Request, res: Response, next: NextFunction) {
  requireMember(req, res, () => {
    if (!req.member?.volunteer) return res.status(403).json({ error: 'volunteers only' });
    next();
  });
}
`;export{e as default};