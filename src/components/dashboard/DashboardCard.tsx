import type { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function DashboardCard({
  title,
  action,
  children,
  className = "",
}: DashboardCardProps) {
  return (
    <section className={`card border-0 shadow-sm dashboard-card ${className}`}>
      <div className="card-body p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <h2 className="card-title fw-bold mb-0">{title}</h2>

          {action}
        </div>

        {children}
      </div>
    </section>
  );
}
