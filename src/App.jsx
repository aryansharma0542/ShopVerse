import { lazy, Suspense } from "react";
import Header from "./component/Header/Header";
import Footer from "./component/Footer/Footer";
import { Routes , Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";

const Shop = lazy(() => import("./pages/Shop"));
const NewArrivals = lazy(() => import("./pages/NewArrivals"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const Deals = lazy(() => import("./pages/Deal"));
const DetailPage = lazy(() => import("./pages/ProductDetail"));
const Login = lazy(() => import("./pages/Login"));
const SignUp = lazy(() => import("./pages/SignUp"));
const Forget = lazy(() => import("./pages/Forget"));
const Reset = lazy(() => import("./pages/Reset"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderConfirm = lazy(() => import("./pages/OrderConfirm"));
const TrackOrder = lazy(() => import("./pages/TrackOrder"));
const FAQ = lazy(() => import("./pages/FAQPage"));

// Admin
const AdminLayout = lazy(() => import("./Admin/Components/AdminLayout/AdminLayout"));
const Orders = lazy(() => import("./Admin/Pages/Orders/Orders"));
const Products = lazy(() => import("./Admin/Pages/Products/Products"));
const Categories = lazy(() => import("./Admin/Pages/Categories/Categories"));
const Customers = lazy(() => import("./Admin/Pages/Customers/Customers"));
const Coupon = lazy(() => import("./Admin/Pages/Coupon/Coupon"));
const Reviews = lazy(() => import("./Admin/Pages/Reviews/Reviews"));
const Setting = lazy(() => import("./Admin/Pages/Settings/Setting"));
const Reports = lazy(() => import("./Admin/Pages/Reports/Reports"));
const Dashboard = lazy(() => import("./Admin/Pages/Dashboard/Dashboard"));


function App(){
    const location = useLocation();
    const hideHeaderFooter = ["/login", "/signup","/forgetpassword","/resetpassword" , "/admin" ].includes(location.pathname.toLowerCase()) || location.pathname.toLowerCase().startsWith("/admin");;
return(
<>
{!hideHeaderFooter && <Header />}
<Suspense fallback={null}>
<Routes>
<Route path="/" element={<Home />}/>
<Route path="/shop" element={<Shop />}/>
<Route path="/shop/:category" element={<Shop />}></Route>
<Route path="/Deals" element={<Deals />}></Route>
<Route path="/Deals/:category" element={<Deals />}></Route>
<Route path="/NewArrivals" element={<NewArrivals />}></Route>
<Route path="/Contact" element={<Contact />}></Route>
<Route path="/About" element={<About />}></Route>
<Route path="/DetailPage/:ProductID" element={<DetailPage />}></Route>
<Route path="/login" element={<Login />}></Route>
<Route path="/signup" element={<SignUp />}></Route>
<Route path="/forgetpassword" element={<Forget />}></Route>
<Route path="/resetpassword" element={<Reset />}></Route>
<Route path="/wishlist" element={<Wishlist />}></Route>
<Route path="/Cart" element={<Cart />}></Route>
<Route path="/Checkout" element={<Checkout />}></Route>
<Route path="/OrderConfirm" element={<OrderConfirm />}></Route>
<Route path="/TrackOrder" element={<TrackOrder/>}></Route>
<Route path="/faqPage" element={<FAQ />}></Route>

{/* Admin */}
<Route path="/admin" element={<AdminLayout />}>
<Route index element={<Dashboard />}></Route>

<Route path="products" element={<Products />}></Route>
    <Route path="orders" element={<Orders />}></Route>
    <Route path="categories" element={<Categories />}></Route>
    <Route path="customers" element={<Customers />}></Route>
    <Route path="coupons" element={<Coupon />}></Route>
    <Route path="reviews" element={<Reviews />}></Route>
    <Route path="settings" element={<Setting />}></Route>
    <Route path="reports" element={<Reports />}></Route>
</Route>

</Routes>
</Suspense>
{!hideHeaderFooter && <Footer />}
</>
)}
export default App;