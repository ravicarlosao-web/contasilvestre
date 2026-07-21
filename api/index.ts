/**
 * Vercel serverless function — wraps the Express app.
 *
 * Vercel routes all /api/* requests here via the rewrite rule in vercel.json.
 * The Express app mounts its router at /api, so paths like /api/healthz
 * are matched correctly by the router inside app.ts.
 */
import app from '../artifacts/api-server/src/app';

export default app;
