/**
 * Placeholder logo mark: a dumbbell on a saffron tile.
 * To use the instructor's real logo, drop the file in src/assets and
 * swap this component's body for an <img> with proper alt text.
 */
function Logo({ className = 'h-9 w-9' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="6" fill="#F5B301" />
      <g fill="#0E1A2B">
        <rect x="4.5" y="11" width="3" height="10" rx="1" />
        <rect x="8.5" y="8" width="3" height="16" rx="1" />
        <rect x="11.5" y="15" width="9" height="2" />
        <rect x="20.5" y="8" width="3" height="16" rx="1" />
        <rect x="24.5" y="11" width="3" height="10" rx="1" />
      </g>
    </svg>
  );
}

export default Logo;