import { Link } from "react-router-dom"
import axios from "axios"
import useSWR, { mutate } from "swr"

export default function ProductCards() {
    const fetcher = async () => {
        const res = await axios.get("http://localhost:5000/products")
        return res.data
    }

    const { data } = useSWR("products", fetcher)
    if (!data)
        return (
            <div className="flex justify-center items-center h-64">
                <h2 className="text-gray-300 text-lg animate-pulse">Loading...</h2>
            </div>
        )

    const deleteProduct = async id => {
        await axios.delete(`http://localhost:5000/products/${id}`)
        mutate("products")
    }

    return (
        <section className="bg-gray-900 text-gray-100 py-16 min-h-screen">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-semibold">🛍 Product Showcase</h2>
                    <Link to="/add">
                        <button className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-lg text-white font-medium text-sm shadow hover:scale-105 transition-transform">
                            + Add Product
                        </button>
                    </Link>
                </div>

                {/* 🆕 Grid Card Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.length !== 0 ? (
                        data.map(product => (
                            <div
                                key={product.id}
                                className="bg-gray-800/80 backdrop-blur-md p-5 rounded-xl shadow-md border border-gray-700 hover:shadow-lg hover:scale-[1.02] transition-transform"
                            >
                                <h3 className="text-xl font-semibold mb-2 text-indigo-400">
                                    {product.name}
                                </h3>
                                <p className="text-gray-300 mb-4">
                                    Price:{" "}
                                    <span className="font-medium text-gray-100">
                    Rp {product.price.toLocaleString("id-ID")}
                  </span>
                                </p>

                                <div className="flex gap-3">
                                    <Link to={`/edit/${product.id}`}>
                                        <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-1.5 rounded-lg text-white font-medium text-xs shadow">
                                            Edit
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => deleteProduct(product.id)}
                                        className="bg-red-600 hover:bg-red-500 px-4 py-1.5 rounded-lg text-white font-medium text-xs shadow"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400 text-center col-span-full">
                            Tidak ada produk.
                        </p>
                    )}
                </div>
            </div>
        </section>
    )
}
