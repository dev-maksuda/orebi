import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import HomeIndex from "./pages/home/HomeIndex";
import AboutIndex from "./pages/about/AboutIndex";
import AccountIndex from "./pages/account/AccountIndex";
import CartIndex from "./pages/cart/CartIndex";
import CheckoutIndex from "./pages/checkout/CheckoutIndex";
import ContactsIndex from "./pages/contacts/ContactsIndex";
import LoginIndex from "./pages/login/LoginIndex";
import ShopIndex from "./pages/shop/ShopIndex";
import ProductDetails from "./pages/product/ProductDetails";
import SignUpIndex from "./pages/signup/SignUpIndex";
import RootLayouts from "./components/layouts/RootLayouts";
import CustomError from "./components/common/CustomError";
import MyAccountLayouts from "./components/layouts/MyAccountLayouts";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<RootLayouts />}>
        <Route index element={<HomeIndex />} />
        <Route path="/about" element={<AboutIndex />} />
        <Route path="/account" element={<AccountIndex />} />
        <Route path="/cart" element={<CartIndex />} />
        <Route path="/checkout" element={<CheckoutIndex />} />
        <Route path="/contacts" element={<ContactsIndex />} />
        <Route path="/login" element={<LoginIndex />} />
        <Route path="/shop" element={<ShopIndex />} />
        <Route path="/shop/:slug" element={<ProductDetails />} />
        <Route path="/signup" element={<SignUpIndex />} />

        <Route element={<MyAccountLayouts />}>
          <Route path="/dashboard" element={"aita dashboard"} />
          <Route path="/others" element={"aita others"} />
          <Route path="/downloads" element={"aita downloads"} />
          <Route path="/address" element={"aita address"} />
          <Route path="/account-details" element={"aita account details"} />
        </Route>

        <Route path="*" element={<CustomError />} />
      </Route>
    </>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
