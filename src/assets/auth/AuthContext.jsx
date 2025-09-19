import React from "react"
import { useContext } from "react"
import { useState } from "react"
import { createContext } from "react"

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    const login = (userData, userToken) => {
        setIsLoggedIn(true);
        setUser(userData);
        setToken(userToken);
    }

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
        setToken(null);
        // Optionally, remove token from localStorage
    };

    const authContextValue = {
        isLoggedIn,
        user,
        token,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    );


}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};