// ------------------ TYPE DEFINITIONS ------------------
// Props ensure type safety and reusability across components
type SystemAnalysisCardProps = {
  icon: string;
  title: string;
  description: string;
  priority: string;
  impact: string;
  type: "critical" | "high" | "medium" | "default";
};

import styles from "@/styles/system-analysis-card.module.css";
import Image from "next/image";
import StatusBadge from "../../components/status_badge";

export default function SystemAnalysisCard({
  icon,
  title,
  description,
  priority,
  impact,
  type,
}: SystemAnalysisCardProps) {
  return (
    <div className={styles.systemAnalysisCard}>
      {/* ------------------ CARD LAYOUT ------------------ */}
      <div className="grid grid-cols-[auto_1fr]">
        {/* Left: Icon */}
        <div className={styles.iconContainer}>
          <Image
            src={icon}
            alt={`${title} Icon`}
            width={28}
            height={28}
            priority={false}
          />
        </div>

        {/* Right: Content */}
        <div>
          {/* Title */}
          <h3 className={styles.cardTitle}>{title}</h3>

          {/* Description */}
          <p className={styles.cardDescription}>{description}</p>

          {/* Badges (Priority + Impact) */}
          <div className="flex flex-wrap gap-2 mt-2">
            <StatusBadge title={priority} type={type} />
            <StatusBadge title={impact} type={type} />
          </div>
        </div>
      </div>
    </div>
  );
}
