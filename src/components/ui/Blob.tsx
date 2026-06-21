export function Blob({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M37.5,-49.5C49.6,-41.7,60.9,-30.5,65.6,-16.6C70.3,-2.7,68.4,13.9,60.5,27.4C52.6,40.9,38.7,51.3,23.2,57.6C7.7,63.9,-9.4,66.1,-24.5,61.2C-39.6,56.3,-52.7,44.3,-60,29.3C-67.3,14.3,-68.8,-3.7,-63.5,-19.3C-58.2,-34.9,-46.1,-48.1,-32,-55.4C-17.9,-62.7,-1.8,-64.1,12.7,-60.6C27.2,-57.1,37.5,-49.5,37.5,-49.5Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}
