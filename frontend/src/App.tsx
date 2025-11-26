import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import { useContext } from "react";
import { UserContext } from "./context/UserContext";
import { Toaster } from "react-hot-toast";

function App() {
  const { userId } = useContext(UserContext);

  return (
    <>
      {/* Globaler Toast Container */}
      <Toaster 
        position="top-left"
        toastOptions={{
          duration: 5000,
        }}
      />

      <Routes>
        {/* Login-Seite: immer erreichbar */}
        <Route path="/" element={<Login />} />

        {/* ResetPassword: nur erreichbar, wenn userId gesetzt */}
        <Route
          path="/reset-password"
          element={userId ? <ResetPassword /> : <Navigate to="/" replace />}
        />

        {/* Dashboard: nur erreichbar, wenn userId gesetzt */}
        <Route
          path="/dashboard"
          element={userId ? <Dashboard /> : <Navigate to="/" replace />}
        />

        {/* Fallback Route für nicht definierte Pfade */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
