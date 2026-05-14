export default function InteractiveCard({ children, className = '', onClick, label }) {
  return (
    <button className={`interactive-card ${className}`} type="button" onClick={onClick} aria-label={label}>
      {children}
    </button>
  );
}
