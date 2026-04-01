import React, { useState } from "react";
import { BrowserRouter as Router, Routes , Route} from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Trips from "./pages/Trips";
import TripDetails from "./pages/TripDetail";
import BookingPage from "./pages/BookingPage";
import Dashboard from "./pages/Dashboard";
import OAuthCallback from "./pages/OAuthCallback";
import MyBookings from "./pages/MyBookings";
import NotFound from "./pages/NotFound";
import AddTrip from "./pages/AddTrip";
import PaymentConfirmation from "./pages/PaymentConfirmation";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Navbar from "./components/Navbar";


function App() {

  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/oauth/callback" element={<OAuthCallback />} />


        <Route path="/trips" element={<Trips />} />
        <Route path="/tripdetails/:id" element={<TripDetails />} />
        <Route path="/" element={<Dashboard />} />
        
        <Route element={<ProtectedRoutes/>}>
          <Route path="/addtrip" element={<AddTrip />} />

          
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/mybookings" element={<MyBookings />} />

          <Route path="/payment/:id" element={<PaymentConfirmation/>}/>
        
        
        </Route>

        <Route path="*" element={<NotFound />} />

      </Routes>
    </Router>
  );
}

export default App;
