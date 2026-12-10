import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useMagnetic } from '../../motion/useMagnetic';

type Common = {
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'quiet';
  arrow?: boolean;
  className?: string;
  magnetic?: boolean;
};
type AsLink = Common & { to: string; onClick?: never; type?: never; disabled?: never };
type AsButton = Common & { to?: undefined; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean };

/** Buttons with restrained magnetic pull, a fill transition and an arrow that steps forward. */
export function Button(props: AsLink | AsButton) {
  const { children, variant = 'primary', arrow = true, className = '', magnetic = true } = props;
  const wrap = useRef<HTMLSpanElement>(null);
  useMagnetic(wrap, magnetic ? 6 : 0);
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.75} />
          <ArrowUpRight size={18} strokeWidth={1.75} />
        </span>
      )}
    </>
  );
  const cls = `btn btn--${variant} ${className}`;
  return (
    <span ref={wrap} className="btn-wrap">
      {'to' in props && props.to ? (
        <Link to={props.to} className={cls}>
          {inner}
        </Link>
      ) : (
        <button type={(props as AsButton).type ?? 'button'} className={cls} onClick={(props as AsButton).onClick} disabled={(props as AsButton).disabled}>
          {inner}
        </button>
      )}
    </span>
  );
}
