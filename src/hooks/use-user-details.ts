import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { walletApi } from "../api/wallet";
import { useAuthStore } from "../stores/auth-store";
import { toast } from "sonner";

export const useUserDetails = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  const query = useQuery({
    queryKey: ["userDetails"],
    queryFn: walletApi.getUserDetails,
    staleTime: Infinity,
    retry: 2,
  });

  useEffect(() => {
    if (query.data?.data) {
      const { apiKey, firstName, lastName } = query.data.data;
      setAuth(apiKey, { firstName, lastName });
      toast.success(`Welcome, ${firstName}!`);
    }
  }, [query.data, setAuth]);

  useEffect(() => {
    if (query.error) {
      toast.error("Failed to load user details. Please try again.");
    }
  }, [query.error]);

  return query;
};
