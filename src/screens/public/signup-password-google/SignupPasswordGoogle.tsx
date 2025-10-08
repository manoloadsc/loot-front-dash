import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import useUserHook from "@/hooks/useUserHook";

export default function SignupPasswordGoogle() {
  const location = useLocation();
  const { userControllerAccountStatus } = useUserHook();
  const [token, setToken] = useState("");
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const urlParts = location.pathname.split("/");
    const tokenIndex =
      urlParts.findIndex((part) => part === "signup-password-google") + 1;
    if (tokenIndex > 0 && tokenIndex < urlParts.length) {
      setToken(urlParts[tokenIndex]);
    }
  }, [location]);

  useEffect(() => {
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        setUserData(decoded);
      } catch (error) {
        console.error("Erro ao decodificar o token:", error);
      }
    }
  }, [token]);


  const getAccountStatus = useCallback(async () => {
    //@ts-ignore
    if (!userData?.email) return;
  
    try {
          //@ts-ignore
      const response = await userControllerAccountStatus({
            //@ts-ignore
        email: userData.email,
      });
        if(token) {
          localStorage.setItem("token", token);
          window.location.href = "/home";
        }
    } catch (error) {
      console.error("Erro ao verificar status da conta:", error);
    }
        //@ts-ignore
  }, [userData?.email]); 

  useEffect(() => {
    getAccountStatus();
  }, [getAccountStatus]);



  return (
    <div className="flex justify-center items-center h-screen w-full">
    </div>
  );
}
