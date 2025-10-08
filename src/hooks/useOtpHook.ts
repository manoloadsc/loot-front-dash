import { otpApi } from "@/client/api";

function useOtpHook() {
  const otpControllerForgotPassword = async (email: string) => {
    try {
      const response = await otpApi.otpControllerForgotPassword(email);
     
      return {
        status: response.status,
        data: response.data,
      };
    } catch (error: any) {
      return {
        status: error.response.status,
        data: error.response.data,
      };
    }
  };

  const otpControllerValidateOtp = async (hash: string, code: number,) => {
    try {
      const response = await otpApi.otpControllerValidateOtp(hash, code);

      return {
        status: response.status,
        data: response.data,
      };
    } catch (error: any) {
      return {
        status: error.response.status,
        data: error.response.data,
      };
    }
  };

  const otpControllerChangePassword = async (hash: string, password: string) => {
    try {
      const response = await otpApi.otpControllerChangePassword(hash, password);
     
      return {
        status: response.status,
        data: response.data,
      };
    } catch (error: any) {
      return {
        status: error.response.status,
        data: error.response.data,
      };
    }
  };

  return {
    otpControllerForgotPassword,
    otpControllerValidateOtp,
    otpControllerChangePassword
  };
}

export default useOtpHook;
