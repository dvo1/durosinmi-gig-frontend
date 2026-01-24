import { useUserDetails } from "../hooks/use-user-details";
import type { ReactNode } from "react";

interface DashboardInitializerProps {
  children: ReactNode;
}

export const DashboardInitializer = ({
  children,
}: DashboardInitializerProps) => {
  // This hook fetches user details and stores API key in Zustand
  const { isLoading, isError } = useUserDetails();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Failed to load user data</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
