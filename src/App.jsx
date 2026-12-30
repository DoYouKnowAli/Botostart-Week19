import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import { getToken } from "./utils/token";

function Private({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}

function Guest({ children }) {
  return getToken() ? <Navigate to="/products" replace /> : children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <Guest>
              <Login />
            </Guest>
          }
        />
        <Route
          path="/register"
          element={
            <Guest>
              <Register />
            </Guest>
          }
        />
        <Route
          path="/products"
          element={
            <Private>
              <Products />
            </Private>
          }
        />
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
