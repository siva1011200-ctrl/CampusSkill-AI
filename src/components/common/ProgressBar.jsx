export function ProgressBar({ value = 0, height = 'h-2', color = 'blue' }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const fillClass =
    color === 'purple'
      ? 'bg-purple-600'
      : color === 'emerald'
      ? 'bg-emerald-600'
      : 'bg-blue-700';

  return (
    <div
      className={`w-full ${height} bg-slate-100 rounded-full overflow-hidden border border-slate-200/70`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`${height} ${fillClass} rounded-full transition-all duration-300`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
