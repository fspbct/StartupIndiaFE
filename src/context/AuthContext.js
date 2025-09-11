// context/AuthContext.js
import { createContext, useContext, useState, useEffect } from "react";
import { axios } from "axios";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(null);
  const [accessToken, setToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true); // ✅ at top level

  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedRole = localStorage.getItem("userRole");
        let storedAccessToken = localStorage.getItem("accessToken");
        let storedRefreshToken = localStorage.getItem("refreshToken");

        if (storedRole) {
          setRole(storedRole);
        }

        if (storedAccessToken) {
          try {
            // Decode JWT to check expiry
            const payload = JSON.parse(atob(storedAccessToken.split(".")[1]));
            const now = Math.floor(Date.now() / 1000);

            if (payload?.exp && payload?.exp < now) {
              // Token expired → try refresh
              if (storedRefreshToken) {
                const res = await axios.post(`${API}/users/refresh-token`, {
                  refreshToken: storedRefreshToken,
                });

                storedAccessToken = res?.data?.accessToken;
                localStorage.setItem("accessToken", storedAccessToken);

                if (res?.data?.refreshToken) {
                  storedRefreshToken = res?.data?.refreshToken;
                  localStorage.setItem("refreshToken", storedRefreshToken);
                }
              } else {
                // No refresh token
                localStorage.clear();
                setIsAuthLoading(false);
                return;
              }
            }

            setToken(storedAccessToken);
            setRefreshToken(storedRefreshToken);
          } catch (err) {
            console.error("Token check failed:", err);
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
          }
        }
      } catch (error) {
        console.error("Auth init error:", error);
      } finally {
        setIsAuthLoading(false); // ✅ done loading
      }
    };

    initAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        role,
        setRole,
        accessToken,
        setToken,
        setRefreshToken,
        isAuthLoading, // ✅ exposed
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

