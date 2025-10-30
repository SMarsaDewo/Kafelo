import { NavLink } from "react-router-dom";
import { Home, Package, PlusCircle } from "lucide-react";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-gray-900 text-gray-100 h-screen p-5 fixed">
            <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
            <nav className="flex flex-col gap-3">
                <NavLink to="/admin/dashboard" className="hover:bg-gray-700 p-2 rounded flex items-center gap-2">
                    <Home size={18}/> Dashboard
                </NavLink>
                <NavLink to="/admin/products" className="hover:bg-gray-700 p-2 rounded flex items-center gap-2">
                    <Package size={18}/> Products
                </NavLink>
                <NavLink to="/admin/products/new" className="hover:bg-gray-700 p-2 rounded flex items-center gap-2">
                    <PlusCircle size={18}/> Add Product
                </NavLink>
            </nav>
        </aside>
    );
}
