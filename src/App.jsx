import React, { useContext, useState } from 'react';
import LoginPage from "./pages/LoginPage";
import MainLayout from './components/MainLayout';
import { UserContext } from './contexts/UserContext';

const App = () => {
  const {user} = useContext(UserContext)
  
  return (
    user ? <MainLayout /> : <LoginPage />
  );
};
export default App; 