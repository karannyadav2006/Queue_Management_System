import {  Routes, Route } from "react-router-dom";
import useGetCurrentUser from "./hooks/useGetCurrentUser";
import { useSelector } from "react-redux";
import ProtectedRoute from "./components/ProctedRoute";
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
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        {/* <Footer /> */}
      </div>
   
  );
}

export default App;