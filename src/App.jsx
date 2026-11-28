import {  Routes, Route } from "react-router-dom";
import useGetCurrentUser from "./hooks/useGetCurrentUser";
import { useSelector } from "react-redux";
import ProtectedRoute from "./components/ProctedRoute";
import StaffDashboard from "./pages/StaffDashboard";
import StaffRoute from "./components/StaffRoute";
import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/AdminDashboard";
import CounterManagement from "./components/admin/CounterManagement";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

import Home from "./pages/Home";
import MyQueue from "./pages/MyQueue";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Signup from "./pages/Signup";


function App() {
 const {  loading } = useGetCurrentUser();

    const userData = useSelector((state) => state.user.userData);

  console.log("Current User:", userData);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    
      <div className="flex min-h-screen flex-col">
        {/* <Navbar /> */}

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/my-queue" element={
              <ProtectedRoute>
              <MyQueue />
              </ProtectedRoute>
              } />

               <Route path="/admin-dashboard" element={
                <AdminRoute>
                <AdminDashboard />
                </AdminRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/queue" element={<MyQueue/>} />
            <Route path="/staff-dashboard" element={
              <StaffRoute>
              <StaffDashboard/>
              </StaffRoute>
              } />
          </Routes>
        </div>

        {/* <Footer /> */}
      </div>
   
  );
}

export default App;