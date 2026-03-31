// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AppLayout from "./pages/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./components/TransactionsPage";
import ThankYou from "./pages/ThankYou";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />
        <Route path="/thankyou" element={<ThankYou />} />
        {/* Layout with inner pages */}
        <Route path="/home" element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }>
          {/* Dashboard */}
          <Route index element={<DashboardPage />} />

          {/* Transactions */}
          <Route path="transactions" element={<TransactionsPage />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;