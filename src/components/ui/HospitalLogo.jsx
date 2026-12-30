import React from 'react';

/**
 * Original Editable Brand Logo for Sukhibhava Hospital — Nizamabad Branch.
 * Clean geometric healthcare emblem combining a rounded medical shield,
 * precision cross, and nurturing teal leaf arc in royal blue & teal.
 * Replace with the official Nizamabad branch logo asset before live launch.
 */
export default function HospitalLogo({ light = false, compact = false }) {
  const shieldBg = light ? 'rgba(255,255,255,0.12)' : '#EDF5FC';
  const shieldBorder = light ? 'rgba(255,255,255,0.28)' : '#CBE0F5';
  const crossFill = light ? '#FFFFFF' : '#163D8E';
  const wordmarkFill = light ? '#FFFFFF' : '#163D8E';
  const subColor = light ? '#34D1BA' : '#189E89';
  const branchColor = light ? '#CBD5E1' : '#4A5F7A';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Original Geometric Medical Cross + Wellness Petal Emblem */}
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="13"
          fill={shieldBg}
          stroke={shieldBorder}
          strokeWidth="1.5"
        />
        {/* Crisp rounded medical cross */}
        <path
          d="M21 10.5C21 9.67157 21.6716 9 22.5 9H25.5C26.3284 9 27 9.67157 27 10.5V21H37.5C38.3284 21 39 21.6716 39 22.5V25.5C39 26.3284 38.3284 27 37.5 27H27V37.5C27 38.3284 26.3284 39 25.5 39H22.5C21.6716 39 21 38.3284 21 37.5V27H10.5C9.67157 27 9 26.3284 9 25.5V22.5C9 21.6716 9.67157 21 10.5 21H21V10.5Z"
          fill={crossFill}
        />
        {/* Teal heartbeat-leaf renewal accent */}
        <path
          d="M24 28.5C24 21.8 29.3 16.5 36 16.5C36 23.2 30.7 28.5 24 28.5Z"
          fill="#22C0A8"
        />
        <circle cx="24" cy="24" r="2.2" fill={light ? '#09255A' : '#FFFFFF'} />
      </svg>

      {/* Wordmark Lockup */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-[17px]' : 'text-[19px] sm:text-[21px]'
          }`}
          style={{ color: wordmarkFill }}
        >
          SUKHIBHAVA
        </span>
        <span
          className="mt-1 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.18em]"
          style={{ color: subColor }}
        >
          Super Specialty Hospital
        </span>
        <span
          className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.16em]"
          style={{ color: branchColor }}
        >
          Nizamabad Branch
        </span>
      </div>
    </div>
  );
}
