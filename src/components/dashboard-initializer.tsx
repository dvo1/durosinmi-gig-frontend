import { useEffect, useRef, type ReactNode } from "react";
import { useUserDetails } from "../hooks/use-user-details";
import { useAuthStore } from "../stores/auth-store";
import { toast } from "sonner";

interface DashboardInitializerProps {
  children: ReactNode;
}

export const DashboardInitializer = ({
  children,
}: DashboardInitializerProps) => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const hasInitialized = useRef(false);

  const { data, isLoading, isError } = useUserDetails();

  useEffect(() => {
    if (data?.data && !hasInitialized.current) {
      const { apiKey, firstName, lastName } = data.data;
      setAuth(apiKey, { firstName, lastName });
      toast.success(`Welcome, ${firstName}!`);
      hasInitialized.current = true;
    }
  }, [data, setAuth]);
 
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        <div>
          <p className="text-primary text-[12px] text-center mt-4">Loading Wallet...</p>
        </div>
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
