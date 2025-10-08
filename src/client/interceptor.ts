import { decodeJWT, encodeJWT } from "@/utils/functionsJwt";
import axios, {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// Função para verificar se o token expirou
//@ts-ignore
const isTokenExpired = (token: string): boolean => {
  const secretKey = import.meta.env.VITE_JWT_SECRET;
  const decodedToken: any = decodeJWT(token);

  if (!decodedToken.user.exp) {
    return true; // Se não houver uma data de expiração, considere o token expirado
  }

  const startDate = new Date(decodedToken.user.exp);

  // Adiciona 72 horas (3 dias) à data de início
  const expDate = new Date(startDate.getTime() + 72 * 60 * 60 * 1000);

  // Verifica se o token já expirou
  if (expDate.getTime() < Date.now()) {
    return true;
  }

  // Se não expirou, atualize o 'exp' para a data atual em ISO string
  decodedToken.user.exp = new Date().toISOString();

  // Re-encode o token com a nova expiração
  //@ts-ignore
  const newToken = encodeJWT(decodedToken, secretKey)
    .then((response: any) => localStorage.setItem("token", response))
    .catch(() => {
      return true;
    });

  return false; // O token ainda é válido
};

// Crie uma instância Axios personalizada
const apiInterceptorInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API, // Substitua pela URL da sua API
});

// Interceptor para solicitações
apiInterceptorInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");

    if (token) {
      //   if (isTokenExpired(token)) {
      //     localStorage.removeItem("token");
      //     window.location.href = "/"; // Redireciona para a página de login
      //   } else {
      config.headers["Authorization"] = `Bearer ${token}`;
      //   }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para respostas
apiInterceptorInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiInterceptorInstance;
