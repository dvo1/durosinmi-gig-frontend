import { useQuery } from "@tanstack/react-query";
import { walletApi } from "../api/wallet";
import { useAuthStore } from "../stores/auth-store";

export const useWalletHistory = (page: number) => {
  const apiKey = useAuthStore((state) => state.apiKey);

  return useQuery({
    queryKey: ["walletHistory", page],
    queryFn: () => walletApi.getWalletHistory(page),
    enabled: !!apiKey, 
  });
};
