import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import OpportunityBoard from "./pages/OpportunityBoard.jsx";
import OpportunityDetail from "./pages/OpportunityDetail.jsx";
import PostOpportunity from "./pages/PostOpportunity.jsx";
import TalentBoard from "./pages/TalentBoard.jsx";
import TalentDetail from "./pages/TalentDetail.jsx";
import CreativeDashboard from "./pages/CreativeDashboard.jsx";
import ClientDashboard from "./pages/ClientDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-paper font-body flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          <Route path="/opportunities" element={<OpportunityBoard />} />
          <Route path="/opportunities/:id" element={<OpportunityDetail />} />
          <Route
            path="/opportunities/new"
            element={
              <ProtectedRoute roles={["client", "admin"]}>
                <PostOpportunity />
              </ProtectedRoute>
            }
          />

          <Route path="/talent" element={<TalentBoard />} />
          <Route path="/talent/:id" element={<TalentDetail />} />

          <Route
            path="/dashboard/creative"
            element={
              <ProtectedRoute role="creative">
                <CreativeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/client"
            element={
              <ProtectedRoute role="client">
                <ClientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
