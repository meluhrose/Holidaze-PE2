import type { ReactNode } from "react";

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  action?: ReactNode;
}

export default function DashboardHeader({
  title,
  subtitle,
  action,
}: DashboardHeaderProps) {
  return (
    <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">
      <div>
        <h1 className="dashboard-title fw-bold mb-2">{title}</h1>

        <p className="text-body-secondary mb-0">{subtitle}</p>
      </div>

      {action}
    </header>
  );
}
