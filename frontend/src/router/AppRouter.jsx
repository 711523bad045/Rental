import { BrowserRouter, Routes, Route } from "react-router-dom";

import Splash from "../pages/auth/Splash";
import Welcome from "../pages/auth/Welcome";
import RoleSelection from "../pages/auth/RoleSelection";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import AuthCallback from "../pages/auth/AuthCallback";

import CompleteProfile from "../pages/onboarding/CompleteProfile";

import CustomerDashboard from "../pages/customer/CustomerDashboard";
import RentalDetails from "../pages/customer/RentalDetails";
import Account from "../pages/customer/Account";
import MyBookings from "../pages/customer/MyBookings";

import MerchantDashboard from "../pages/merchant/MerchantDashboard";
import AddRental from "../pages/merchant/AddRental";
import MyRentals from "../pages/merchant/MyRentals";
import MerchantProfile from "../pages/merchant/MerchantProfile";
import MerchantBookings from "../pages/merchant/MerchantBookings";
import Profile from "../pages/customer/Profile";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/role" element={<RoleSelection />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/complete-profile" element={<CompleteProfile />} />

        {/* Customer */}
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/rental/:id" element={<RentalDetails />} />
        <Route path="/account" element={<Account />} />
        <Route path="/account/bookings" element={<MyBookings />} />
        <Route path="/account/profile" element={<Profile />} />
        {/* Merchant */}
        <Route path="/merchant" element={<MerchantDashboard />} />
        <Route path="/merchant/add-rental" element={<AddRental />} />
        <Route path="/merchant/my-rentals" element={<MyRentals />} />
        <Route path="/merchant/complete-profile"element={<MerchantProfile />}/>
         <Route path="/merchant/bookings"element={<MerchantBookings />}/>
        {/* 404 */}
        <Route path="*" element={<h1>404 Page Not Found</h1>} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;