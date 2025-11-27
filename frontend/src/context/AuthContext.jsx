import React, { createContext, useState, useEffect, useContext, useRef } from "react";
import keycloak from "../auth/keycloak";
import axios from "axios";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const initialized = useRef(false);

    useEffect(() => {
        const initKeycloak = async () => {
            // Prevent double initialization
            if (initialized.current) {
                return;
            }
            initialized.current = true;

            try {
                const authenticated = await keycloak.init({
                    onLoad: "check-sso",
                    silentCheckSsoRedirectUri: window.location.origin + "/silent-check-sso.html",
                    pkceMethod: "S256",
                });

                setIsAuthenticated(authenticated);

                if (authenticated) {
                    // Setup Axios interceptor
                    axios.interceptors.request.use((config) => {
                        config.headers.Authorization = `Bearer ${keycloak.token}`;
                        return config;
                    });

                    // Fetch User Profile from Backend (which syncs with DB)
                    try {
                        const res = await axios.get("http://localhost:5000/api/auth/profile");
                        setUser(res.data);
                    } catch (error) {
                        console.error("Failed to fetch user profile", error);
                    }
                }
            } catch (error) {
                console.error("Keycloak init failed", error);
            } finally {
                setLoading(false);
            }
        };

        initKeycloak();

        // Auto refresh token
        const refreshToken = setInterval(() => {
            if (keycloak.authenticated) {
                keycloak.updateToken(70).catch(() => {
                    console.error('Failed to refresh token');
                    keycloak.logout();
                });
            }
        }, 60000); // Check every minute

        return () => {
            clearInterval(refreshToken);
        };
    }, []);

    const login = () => keycloak.login();
    const logout = () => keycloak.logout();
    const hasRole = (roles) => {
        if (!user) return false;
        return roles.includes(user.role);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout, hasRole, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
