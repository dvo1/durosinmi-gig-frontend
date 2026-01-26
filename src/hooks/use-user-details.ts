import { useQuery } from "@tanstack/react-query";
import { walletApi } from "../api/wallet";

export const useUserDetails = () => {
  return useQuery({
    queryKey: ["userDetails"],
    queryFn: walletApi.getUserDetails,
    staleTime: Infinity,
    retry: 2,
  });
};
