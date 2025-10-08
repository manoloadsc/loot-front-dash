import { userApi } from "@/client/api";
import { Api } from "@/client/api";
import { SignUpDto, AccountStatusRequestDto } from "@/client/api-back";

function useUserHook() {
  const register = async (signUpDto: SignUpDto) => {
    try {
      const response = await userApi.userControllerCreateUser(signUpDto);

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
  const userControllerGetUserPlan = async (token: string) => {
    try {
      const response = await Api.get("api/user/plan", {
        headers: { Authorization: `Bearer ${token}` },
      });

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

  const userControllerGetFirst = async () => {
    try {
      const response = await userApi.userControllerIsFirstSubscribe();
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

  const userControllerAccountStatus = async ({
    email,
  }: AccountStatusRequestDto) => {
    try {
      if (!email) {
        // Retorna um erro se o email não for fornecido
        return {
          status: 400,
          data: {
            message: "Email is required",
          },
        };
      }

      const response = await userApi.userControllerAccountStatus({
        email: email,
      });

      return {
        status: response.status,
        data: response.data,
      };
    } catch (error: any) {
      // Verifica se o erro possui resposta para evitar um erro caso não tenha
      const errorStatus = error?.response?.status || 500; // Default para 500
      const errorData = error?.response?.data || {
        message: "Internal server error",
      };

      return {
        status: errorStatus,
        data: errorData,
      };
    }
  };

  return {
    register,
    userControllerGetUserPlan,
    userControllerGetFirst,
    userControllerAccountStatus,
  };
}

export default useUserHook;
