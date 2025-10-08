import { Api } from "@/client/api";

function useAmazonAuth() {
  const isConnect = async (token: string) => {
    try {
      const res = await Api.get(`/api/dashboard/is-connected`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const connect = async (token: string) => {
    try {
      const res = await Api.get(`/api/dashboard/connect`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const verifyConnection = async (
    token: string,
    selling_partner_id: string,
    spapi_oauth_code: string
  ) => {
    try {
      const res = await Api.post(
        `/api/dashboard/verify`,
        {
          spapi_oauth_code,
          selling_partner_id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res;
    } catch (error) {
      throw error;
    }
  };

  return {
    isConnect,
    connect,
    verifyConnection,
  };
}

export default useAmazonAuth;
