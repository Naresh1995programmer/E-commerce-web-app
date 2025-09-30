import { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shopcontext } from './Shopcontext';

export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState(() => {
    return localStorage.getItem("username") || "";
  });
  // console.log(username)
  const { getTotalCartAmount } = useContext(Shopcontext)

  const navigate = useNavigate();


  useEffect(() => {
    const stored = localStorage.getItem("username");
    if (stored) {
      setUsername(stored);
    }
  }, []);

  const login = (name) => {
    localStorage.setItem("username", name);
    setUsername(name);
  };

  const logout = () => {
    localStorage.removeItem("username");
    setUsername("");
    navigate('/')
    getTotalCartAmount()[1] = 0;
    window.location.href = '/';

  };

  return (
    <AuthContext.Provider value={{ username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
