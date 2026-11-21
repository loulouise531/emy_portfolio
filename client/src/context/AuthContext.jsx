import { useState } from "react";
import { AuthContext } from "./AuthContext.js";

function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [token, setToken] = useState(() => {
        return localStorage.getItem("token");
    });
    const signin = (userData, jwtToken) => {
        setUser(userData);
        setToken(jwtToken);

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", jwtToken);
    };
    const signout = () => {
        setUser(null);
        setToken(null);

        localStorage.removeItem("user");
        localStorage.removeItem("token");
    };
    return (
        <AuthContext.Provider value={{ user, token, signin, signout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;