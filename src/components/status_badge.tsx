// ------------------ TYPE DEFINITIONS ------------------
type StatusBadgeProps = {
  title: string;
  id?: string;
  type?: "critical" | "high" | "medium" | "default";
};

export default function StatusBadge({
  title,
  id,
  type = "default",
}: StatusBadgeProps) {
  // ------------------ STYLE HANDLING ------------------
  // Apply dynamic styles based on badge type
  const badgeClass = `statusBadge ${type}`;
  const dotClass = `statusBadge__dot ${type}`;

  return (
    <div id={id} className={badgeClass} role="status" aria-label={title}>
      {/* Decorative dot (could style via CSS with ::before instead of <div>) */}
      <span className={dotClass} aria-hidden="true"></span>

      {/* Title (visible text) */}
      <span className="statusBadge__text">{title}</span>
    </div>
  );
}
