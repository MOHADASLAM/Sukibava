import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Signature split-pill CTA inspired by the reference interface:
 * Primary: deep royal-blue pill + vibrant teal circular/tab arrow cap
 * Secondary: clean white outlined pill + vibrant teal arrow cap
 */
export default function PillButton({
  to,
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
}) {
  const isPrimary = variant === 'primary';
  const isLight = variant === 'light';

  const baseClasses =
    'group inline-flex items-center justify-between gap-3 rounded-full font-display font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-teal/60 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap';

  const sizeClasses =
    size === 'sm'
      ? 'pl-5 pr-1 py-1 text-sm'
      : size === 'lg'
        ? 'pl-7 pr-1.5 py-1.5 text-[15px]'
        : 'pl-6 pr-1 py-1 text-sm sm:text-[15px]';

  const colorClasses = isPrimary
    ? 'bg-brand-blue text-white shadow-pill hover:bg-brand-navy hover:-translate-y-0.5'
    : isLight
      ? 'bg-white text-brand-navy shadow-card hover:shadow-card-hover hover:-translate-y-0.5'
      : 'bg-white text-brand-ink border border-slate-300 hover:border-brand-blue hover:text-brand-blue shadow-sm hover:-translate-y-0.5';

  const capSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-10 w-10';

  const inner = (
    <>
      <span className="tracking-tight">{children}</span>
      <span
        className={`flex ${capSize} shrink-0 items-center justify-center rounded-full bg-brand-teal text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-brand-teal-dark`}
      >
        <ArrowRight className={size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${sizeClasses} ${colorClasses} ${className}`}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${sizeClasses} ${colorClasses} ${className}`}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses} ${colorClasses} ${className}`}
    >
      {inner}
    </button>
  );
}
