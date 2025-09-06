import { BrowserRouter, Route, Routes } from "react-router";
import Auth from "../Pages/Auth/Auth.jsx";
import Register from "../Pages/Auth/Register/Register.jsx";
import Error from "../Pages/Error/Error.jsx";
import Navbar from "../Components/Navbar/Navbar.jsx";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Auth/Login/Login";

const MainLayout = () => {
  return (
    <div className="text-white-500">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};
export default MainLayout;
