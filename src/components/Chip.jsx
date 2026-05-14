export default function Chip({ children, isActive, onClick }) {
  return (
    <button
      className={`chip ${isActive ? 'chip--active' : ''}`}
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
