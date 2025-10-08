import { Api } from "@/client/api";

export interface CampaignsQueryParams {
    take?: number;
    skip?: number;
    endDate?: string;
    startDate?: string;
    maxImpressions?: number;
    minImpressions?: number;
    maxClicks?: number;
    minClicks?: number;
    maxAcos?: number;
    minAcos?: number;
    maxSales?: number;
    minSales?: number;
    maxCost?: number;
    minCost?: number;
    adStatus?: string;
    campaignName?: string;
    campaignStatus?: 'ENABLED' | 'PAUSED' | string;
}

export interface FinanceAdsQueryParams {
    endDate?: string;
    startDate?: string;
}

function useAmazonAds() {
    const connectAds = async (token: string) => {
        try {
            const res = await Api.get(`/api/dashboard/ads/connect`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return res;
        } catch (error) {
            console.log(error);
        }
    };

    const verifyAds = async (token: string, sellerId: string, code: string) => {
        try {
            const res = await Api.post(`/api/dashboard/ads/verify`,
                {
                    code,
                    sellerId,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            return res;
        } catch (error) {
            console.log(error);
        }
    }

    const syncAds = async (token: string, sellerId: string) => {
        try {
            const res = await Api.post(`/api/dashboard/ads/sync-reports/${sellerId}`, {
                sellerId,
            },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            return res;
        } catch (error) {
            console.log(error);
        }
    }

    const getCampaignsAds = async (token: string, sellerId: string, filters: CampaignsQueryParams) => {
        try {
            const res = await Api.get(`/api/dashboard/ads/campaigns/${sellerId}`, {
                headers: { Authorization: `Bearer ${token}` },
                params: filters
            });
            return res;
        } catch (error) {
            console.log(error);
        }
    }

    const financialCampaigns = async (token: string, sellerId: string, startDate?: string, endDate?: string) => {
        try {
            const res = await Api.get(`/api/dashboard/finance/${sellerId}/ads`, {
                headers: { Authorization: `Bearer ${token}` },
                params: {
                    startDate,
                    endDate
                }
            });
            return res;
        } catch (error) {
            console.log(error);
        }
    }

    return {
        connectAds,
        verifyAds,
        syncAds,
        getCampaignsAds,
        financialCampaigns
    }
}

export default useAmazonAds;


