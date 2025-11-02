import React from "react";
import Routes from "./Routes";
import { AuthProvider } from "./contexts/AuthContext";
import { ToastProvider } from "./contexts/ToastContext";
import Toaster from "./components/ui/Toaster";

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Routes />
        <Toaster />
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
