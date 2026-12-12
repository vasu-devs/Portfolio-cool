import { Link, useLocation, type LinkProps } from 'react-router-dom';
import { projectPath } from '../lib/metadata';

// Shareable links always point to the case study. Only this tab remembers the page under the sheet.
export function ProjectLink({ slug, ...props }: Omit<LinkProps, 'to' | 'state'> & { slug: string }) {
  const { pathname } = useLocation();
  return <Link {...props} to={projectPath(slug)} state={{ background: pathname }} />;
}
