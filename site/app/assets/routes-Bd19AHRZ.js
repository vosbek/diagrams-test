var e=`import { Router } from 'express';
import { addTool, getTool, listTools } from './catalog.js';
import { borrowTool, loansOf, returnTool } from './loans.js';
import { requireMember, requireVolunteer } from './session.js';

// The JSON API the web pages call. Browsing is open to anyone; lending needs a signed-in member.
export const routes = Router();

routes.get('/api/tools', async (req, res) => {
  res.json(await listTools(req.query.category as string | undefined));
});

routes.get('/api/tools/:id', async (req, res) => {
  const tool = await getTool(req.params.id);
  if (!tool) return res.status(404).json({ error: 'no such tool' });
  res.json(tool);
});

// Volunteers add tools that were donated.
routes.post('/api/tools', requireVolunteer, async (req, res) => {
  res.status(201).json(await addTool(req.body));
});

// Borrow a tool for a number of days (7 unless asked).
routes.post('/api/loans', requireMember, async (req, res) => {
  try {
    const loan = await borrowTool(req.member!.id, req.body.toolId, req.body.days);
    res.status(201).json(loan);
  } catch (err: any) {
    // FAILED_PRECONDITION: the tool is out already, or the member has too many.
    res.status(err.code === 9 ? 409 : 502).json({ error: err.details ?? 'could not borrow' });
  }
});

// Bring it back; a late return comes back with its fee.
routes.post('/api/loans/:id/return', requireMember, async (req, res) => {
  res.json(await returnTool(req.params.id));
});

routes.get('/api/me/loans', requireMember, async (req, res) => {
  res.json(await loansOf(req.member!.id));
});
`;export{e as default};