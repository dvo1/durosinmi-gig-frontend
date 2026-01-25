import type { UserDetailsResponse, WalletHistoryResponse } from "../models/wallet";
import { apiClient } from "./client";
import { API_ROUTES } from "./routes";

export const walletApi = {
  getUserDetails: async (): Promise<UserDetailsResponse> => {
    const response = await apiClient.get<UserDetailsResponse>(
      API_ROUTES.WALLET.USER_DETAILS
    );
    return response.data;
  },

  getWalletHistory: async (page: number): Promise<WalletHistoryResponse> => {
    const response = await apiClient.get<WalletHistoryResponse>(
      API_ROUTES.WALLET.HISTORY(page)
    );
    return response.data;
  },
};
