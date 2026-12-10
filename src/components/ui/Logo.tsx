import { Link } from 'react-router-dom';

export function LogoMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="logo__mark">
      <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle className="logo__node" cx="25" cy="16" r="2.7" fill="var(--c-mist)" />
      <circle cx="16" cy="16" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="ORBIT STUDIO — home">
      <LogoMark />
      <span className="logo__word">
        ORBIT<span> STUDIO</span>
      </span>
    </Link>
  );
}
