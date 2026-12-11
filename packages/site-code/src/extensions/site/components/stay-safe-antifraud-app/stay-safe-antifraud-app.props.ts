import type { A11y, Direction } from '@wix/editor-react-types';
import type { ElementState } from '@wix/react-component-utils';

export type StaySafeAntifraudAppProps = {
  id: string;
  className?: string;
  a11y?: A11y;
  isOpen?: ElementState<boolean>;
  title?: string;
  description?: string;
  ctaLabel?: string;
  eyebrow?: string;
  dashboardTitle?: string;
  privacyLabel?: string;
  onClick?: (event: React.MouseEvent) => void;
  onMouseIn?: (event: React.MouseEvent) => void;
  onMouseOut?: (event: React.MouseEvent) => void;
  onFocus?: (event: React.FocusEvent) => void;
  onBlur?: (event: React.FocusEvent) => void;
  elementProps?: {
    staySafeAntifraudAppTitle?: { className?: string };
    staySafeAntifraudAppDescription?: { className?: string };
    staySafeAntifraudAppCta?: { className?: string };
    staySafeAntifraudAppEyebrow?: { className?: string };
  };
  direction?: Direction;
};

export const defaultProps = {
  title: 'Stay Safe',
  description: 'Доверие начинается с проверки. Защитите себя от мошенников — в интернете и при покупках рядом с домом.',
  ctaLabel: 'Start for FREE',
  eyebrow: 'НЕ ДАЙТЕ ОБМАНУ ШАНСА',
  dashboardTitle: 'Проверьте, прежде чем доверять.',
  privacyLabel: 'Без отправки данных · Без перехода по ссылкам · Бесплатно',
  isOpen: false,
} as const satisfies Omit<StaySafeAntifraudAppProps, 'id' | 'className'>;
