import React, { useEffect, useState } from 'react';
import {
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  User,
  DollarSign,
  ArrowLeft,
  Download,
  ChevronRight
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const PaymentConfirmation = () => {
  const navigate = useNavigate();
  const bookingId = useParams().id;
  const [booking,setBooking] = useState({});

  
  useEffect(() =>{
    const fetchBookingData = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/bookings/${bookingId}`,{
          headers:{
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`
          }
        });

        console.log(response.data.booking)
        setBooking(response.data.booking);
      }catch (error) {
        console.error("Error fetching booking data:", error);
      }
    }
    fetchBookingData();
  },[])
  // In production, you'd fetch this using the booking ID from backend
  // For this example, assume booking is passed via navigation state

  const formattedDate = booking.startDate
    ? new Date(booking.startDate).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
    : "";

  // Only show confirmation if booking is paid and has a paymentId
  if (!booking.isPaid || !booking.paymentId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-300 p-4">
        <div className="backdrop-blur-md bg-white/80 rounded-3xl border border-white/20 p-8 max-w-lg w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-red-500 mb-2">Payment not confirmed</h2>
          <p className="text-gray-700 mb-4">We could not find a confirmed payment for this booking.</p>
          <button
            onClick={() => navigate('/mybookings')}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-300 flex items-center justify-center p-4">
      <div className="backdrop-blur-md bg-white/80 rounded-3xl shadow-2xl border border-white/20 max-w-xl w-full p-8">
        
        {/* Success Icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full mb-4 animate-bounce">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-800 to-purple-600 bg-clip-text text-transparent mb-2">
            Payment Successful!
          </h1>
          <p className="text-gray-600">
            {booking.name}, your booking is confirmed!
          </p>
        </div>

        {/* Booking Details */}
        <div className="backdrop-blur-md bg-white/70 rounded-2xl border border-white/20 p-6 mb-8 shadow-sm">
          <div className="flex items-center mb-4">
            <img
              src={booking.trip.imageUrls[0]?.url}
              alt={booking.trip.title}
              className="w-24 h-24 object-cover rounded-lg mr-4 border border-white/20"
            />
            <div>
              <h2 className="font-bold text-gray-800 text-lg">{booking.trip.title}</h2>
              <div className="flex items-center text-gray-600 text-sm mb-1">
                <MapPin className="w-4 h-4 mr-1 text-blue-500" /> {booking.trip.location}
              </div>
              <div className="flex items-center text-gray-600 text-sm mb-1">
                <Calendar className="w-4 h-4 mr-1 text-yellow-400" /> {formattedDate}
              </div>
              <div className="flex items-center text-gray-600 text-sm">
                <User className="w-4 h-4 mr-1 text-blue-500" /> {booking.travellers}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-gray-700 font-medium">Payment ID:</span>
            <span className="font-mono text-indigo-500">{booking.paymentId}</span>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="backdrop-blur-md bg-white/70 rounded-2xl border border-white/20 p-6 mb-8">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <DollarSign className="text-blue-500" size={18} />
            Payment Summary
          </h3>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Amount Paid</span>
            <span className="font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent text-lg">
              ${booking.cost.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Paid To</span>
            <span className="text-gray-700">Tripzy</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Booker</span>
            <span className="text-gray-700">{booking.name}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigate('/mybookings')}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <ChevronRight size={18} />
            <span>View My Bookings</span>
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 backdrop-blur-md bg-white/50 hover:bg-white/70 text-gray-700 border border-white/20 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-2 backdrop-blur-md bg-white/50 hover:bg-white/80 text-gray-700 border border-white/20 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            <Download size={18} />
            <span>Download Receipt</span>
          </button>
        </div>

        {/* Confirmation Notice */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          A confirmation email has been sent to <span className="font-medium text-indigo-500">{booking.email}</span>.<br />
          For support, <a href="/contact" className="underline text-blue-600 hover:text-purple-600 transition-colors">contact us</a>.
        </div>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
