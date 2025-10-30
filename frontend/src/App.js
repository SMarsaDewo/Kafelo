import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddProduct from "./components/AddProduct";
import EditProduct from "./components/EditProduct";
import ProductList from "./components/ProductList";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductCards from "./pages/ProductCards"
import TablesPage from "./pages/TablesPage";
import OrderTablePage from "./pages/OrderTablePage";

export default function App() {
    return (
        <BrowserRouter>
            <div className="font-sans bg-gray-900 text-gray-100 min-h-screen flex flex-col">
                <Navbar />
                <Routes>
                    <Route
                        path="/"
                        element={
                            <>
                                <HeroSection />
                                <main id="products" className="max-w-5xl mx-auto mt-10 px-6">
                                    <ProductList />
                                </main>
                            </>
                        }
                    />
                    <Route path="/" element={<ProductList />} />
                    <Route path="/products" element={<ProductCards />} />
                    <Route path="/add" element={<AddProduct />} />
                    <Route path="/edit/:id" element={<EditProduct />} />
                    <Route path="/cards" element={<ProductCards />} />
                    <Route path="/tables" element={<TablesPage />} />
                    <Route path="/order-table" element={<OrderTablePage />} />


                </Routes>
                <footer className="mt-auto text-center py-4 text-gray-500 border-t">
                    © {new Date().getFullYear()} Kafelo. All rights reserved.
                </footer>
            </div>
        </BrowserRouter>
    );
}
