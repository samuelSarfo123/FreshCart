import MainLayout from "./components/layout/MainLayout"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import CategoryPage from "./pages/CategoryPage"
import ProductPage from "./pages/ProductPage"
import CartPage from "./pages/CartPage";
import ProductDetails from "./pages/ProductDetails";
import CheckOutPage from "./pages/CheckOutPage";
import LandingPage from "./pages/LandingPage"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import ProtectedRoute from "./context/ProtectedRoute"
function App(){
 return (
  <BrowserRouter>
  <Routes>
    {/* Public: no login required */}
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<SignUp  />} />

    {/* Protected shopping app */}
    <Route element={<ProtectedRoute />}>
      <Route element={<MainLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/categorypage" element={<CategoryPage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckOutPage />} />
      </Route>
    </Route>
  </Routes>
</BrowserRouter>
 )

}



export default App 