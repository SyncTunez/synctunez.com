import React, { useId } from 'react';

export const WindowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  const gradientId = `stz-bg-${useId().replace(/:/g, '')}`;
  const bg = `url(#${gradientId})`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="128"
      height="128"
      viewBox="0 0 128 128"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="128" y2="128">
          <stop offset="0" stopColor="#4f6ef7" />
          <stop offset="1" stopColor="#2238b8" />
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="30" fill={bg} />
      <circle cx="48" cy="64" r="31" fill="#fff" />
      <circle cx="48" cy="64" r="22" fill="none" stroke="#2a44cc" strokeOpacity=".25" strokeWidth="2" />
      <circle cx="48" cy="64" r="10" fill="#2a44cc" />
      <circle cx="48" cy="64" r="2.5" fill="#fff" />
      <circle cx="80" cy="64" r="32" fill="#fff" stroke={bg} strokeWidth="3" />
      <circle cx="80" cy="64" r="22" fill="none" stroke="#2a44cc" strokeOpacity=".25" strokeWidth="2" />
      <circle cx="80" cy="64" r="10" fill="#8fd8ff" />
      <circle cx="80" cy="64" r="2.5" fill="#fff" />
    </svg>
  );
};
