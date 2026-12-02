import type { ReactNode } from "react";
import ProfileCard from "./ProfileCard";
import ProfileDetails from "./ProfileDetails";
import DashboardHeader from "./DashboardHeader";

interface DashboardLayoutProps {
  title: string;
  subtitle: string;
  action?: ReactNode;
  children: ReactNode;
}

export default function DashboardLayout({
  title,
  subtitle,
  action,
  children,
}: DashboardLayoutProps) {
  return (
    <main className="flex-grow-1 py-5">
      <div className="container">
        <DashboardHeader title={title} subtitle={subtitle} action={action} />

        <div className="row g-4">
          {/* Shared profile sidebar */}
          <div className="col-12 col-lg-4 col-xl-3">
            <ProfileCard />
            <ProfileDetails />
          </div>

          {/* Dashboard-specific content */}
          <div className="col-12 col-lg-8 col-xl-9">{children}</div>
        </div>
      </div>
    </main>
  );
}
