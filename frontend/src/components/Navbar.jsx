import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-white shadow-sm sticky top-0 z-10">
            <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-semibold text-indigo-600">
                    🛒 Kafelo
                </Link>
                <div className="space-x-6">
                    <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
                    <Link to="/add" className="text-gray-700 hover:text-indigo-600">Add Product</Link>
                </div>
            </div>
        </nav>
    );
}
