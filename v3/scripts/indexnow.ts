import { createHash } from 'node:crypto';

// A stable, public ownership file scoped to this Vercel project and canonical host.
// Never publish the project identifier, credentials or deployment-specific details.
export function indexNowMarker(projectId: string, host: string) {
  if (!/^prj_[a-zA-Z0-9_-]+$/.test(projectId)) throw new Error('Expected the Vercel project ID');
  return createHash('sha256').update(`indexnow:${host}:${projectId}`).digest('hex');
}
