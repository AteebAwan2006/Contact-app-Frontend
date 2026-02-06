import React from "react";
import "./App.css";
import SignUp from "./MyComponent/SignUP";
import Navbar from "./MyComponent/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./MyComponent/Login";
import Contact from "./MyComponent/Contact";
import ProtectedRoute from "./MyComponent/protectedRoute";
import PublicRoute from "./MyComponent/PublicRoute";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<PublicRoute><SignUp/></PublicRoute>} />
          <Route path="/login" element={ <PublicRoute><Login/></PublicRoute>} />
          <Route  path="/contacts" element={<ProtectedRoute><Contact /></ProtectedRoute>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
