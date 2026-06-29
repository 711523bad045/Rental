import { BrowserRouter, Routes, Route } from "react-router-dom";

import Splash from "../pages/auth/Splash";
import Welcome from "../pages/auth/Welcome";
import RoleSelection from "../pages/auth/RoleSelection";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import CustomerDashboard from "../pages/customer/CustomerDashboard";
import MerchantDashboard from "../pages/merchant/MerchantDashboard";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/role" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/merchant" element={<MerchantDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;