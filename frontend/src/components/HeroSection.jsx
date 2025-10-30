import { Link } from "react-router-dom";

export default function HeroSection() {
    return (
        <section
            data-aos="fade-up"
            className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500
                 dark:from-gray-800 dark:via-gray-900 dark:to-black text-white dark:text-gray-100 py-24"
        >
            {/* Background Shape Decorative */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl top-20 left-10 animate-pulse"></div>
                <div className="absolute w-80 h-80 bg-purple-400/20 rounded-full blur-3xl bottom-10 right-20 animate-ping"></div>
            </div>

            {/* Main Content */}
            <div className="relative max-w-5xl mx-auto px-6 text-center">
                <h1
                    data-aos="fade-down"
                    className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 tracking-tight"
                >
                    Kelola Produk Kafe Anda <br />
                    <span className="text-yellow-300 dark:text-indigo-400">
                        dengan Mudah & Elegan ☕
                    </span>
                </h1>

                <p
                    data-aos="fade-up"
                    className="text-lg md:text-xl text-gray-100 dark:text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto"
                >
                    Aplikasi manajemen produk untuk pemilik kafe modern. Tambahkan, edit, dan kelola menu favorit pelanggan Anda
                    — semuanya dalam satu dashboard intuitif.
                </p>

                {/* Tombol Navigasi */}
                <div
                    data-aos="zoom-in"
                    className="flex flex-wrap justify-center gap-4"
                >
                    <Link
                        to="/products"
                        className="px-8 py-3 bg-white text-indigo-700 font-semibold rounded-xl
                        hover:scale-105 hover:shadow-lg transition-transform duration-200"
                    >
                        📦 Lihat Produk
                    </Link>

                    <Link
                        to="/add"
                        className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-xl
                        hover:bg-indigo-500 hover:shadow-md transition-all duration-200"
                    >
                        ➕ Tambah Produk
                    </Link>

                    <Link
                        to="/tables"
                        className="px-8 py-3 bg-emerald-600 text-white font-semibold rounded-xl
                        hover:bg-emerald-500 hover:shadow-md transition-all duration-200"
                    >
                        🪑 Tambah Meja
                    </Link>

                    <Link
                        to="/order-table"
                        className="px-8 py-3 bg-amber-500 text-gray-900 font-semibold rounded-xl
                        hover:bg-amber-400 hover:shadow-md transition-all duration-200"
                    >
                        ☕ Pesan Meja
                    </Link>
                </div>
            </div>
        </section>
    );
}
