import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../ui/Icon';

/** One result line that comes in after the check mark. */
export function Fact({
  order,
  icon,
  title,
  detail,
  warn = false,
  action,
}: {
  order: number;
  icon: IconName;
  title: string;
  detail?: string;
  warn?: boolean;
  action?: ReactNode;
}) {
  return (
    <div
      className={`fact rise ${warn ? 'warn' : ''}`}
      style={{ animationDelay: `${0.95 + order * 0.18}s` }}
    >
      <Icon name={icon} size={26} weight={2.6} />
      <span>
        <strong>{title}</strong>
        {detail}
      </span>
      {action}
    </div>
  );
}
