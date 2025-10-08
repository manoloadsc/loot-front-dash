import { authApi  } from "@/client/api";
import { AuthLoginDto } from "@/client/api-back";

function useAuthHook() {
  const login = async (authLoginDto: AuthLoginDto) => {
    try {
      const response = await authApi.authControllerLogin(authLoginDto);

      if (response.status === 201) {
        localStorage.setItem("token", response.data.access_token);
      }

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
  
  const logout = () => {
    try {

        localStorage.removeItem("token");
        localStorage.removeItem("sellerId");

      return {
        status: 201,
      };

    } catch (error: any) {

      return {
        status: error.response.status,
      };

    }
  };

  const loginGoogle = async () => {
    window.location.href = "https://api.loot.cx/api/auth/google"
  };


  return {
    login,
    logout,
    loginGoogle
  };
}

export default useAuthHook;
