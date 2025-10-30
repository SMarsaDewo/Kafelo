import React from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import useSWR, { mutate } from 'swr'

const ProductList = () => {
    const fetcher = async () => {
        const response = await axios.get('http://localhost:5000/products')
        return response.data
    }

    const { data } = useSWR('products', fetcher)
    if (!data) {
        return (
            <div className="flex justify-center items-center h-64">
                <h2 className="text-gray-300 text-lg animate-pulse">Loading...</h2> {/* 🆕 lebih elegan */}
            </div>
        )
    }

    const deleteProduct = async productId => {
        await axios.delete(`http://localhost:5000/products/${productId}`)
        mutate('products')
    }

    return (
        // ✏️ ubah wrapper jadi full width + padding modern + text light
        <section className="py-10 px-4 bg-gray-900 text-gray-100 min-h-[70vh]">
            <div className="max-w-6xl mx-auto">
                {/* ✏️ tombol add jadi lebih modern */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">📦 Product List</h2>
                    <Link to="/add">
                        <button
                            type="button"
                            className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-lg text-white font-medium text-sm shadow transition-transform hover:scale-105"
                        >
                            + Add Product
                        </button>
                    </Link>
                </div>

                {/* ✏️ ubah tabel background agar sesuai dengan dark theme */}
                <div className="overflow-x-auto bg-gray-800/70 backdrop-blur-md rounded-xl shadow-md border border-gray-700">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-800/90 text-gray-200 uppercase text-xs border-b border-gray-700">
                        <tr>
                            <th scope="col" className="py-3 px-6">#</th>
                            <th scope="col" className="py-3 px-6">Product Name</th>
                            <th scope="col" className="py-3 px-6">Price</th>
                            <th scope="col" className="py-3 px-6 text-center">Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        {data.length !== 0 ? (
                            data.map((product, index) => (
                                // ✏️ ubah warna row agar lebih halus dan readable di dark mode
                                <tr
                                    key={product.id}
                                    className="border-b border-gray-700 hover:bg-gray-800/60 transition"
                                >
                                    <td className="py-4 px-6 text-gray-300">{index + 1}</td>
                                    <td className="py-4 px-6 font-medium text-gray-100">
                                        {product.name}
                                    </td>
                                    <td className="py-4 px-6 text-gray-300">
                                        Rp {product.price.toLocaleString('id-ID')}
                                    </td>
                                    <td className="py-4 px-6 flex justify-center gap-2">
                                        <Link to={`/edit/${product.id}`}>
                                            <button
                                                type="button"
                                                className="bg-indigo-600 hover:bg-indigo-500 px-4 py-1.5 rounded-lg text-white font-medium text-xs shadow hover:scale-105 transition-transform"
                                            >
                                                Edit
                                            </button>
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => deleteProduct(product.id)}
                                            className="bg-red-600 hover:bg-red-500 px-4 py-1.5 rounded-lg text-white font-medium text-xs shadow hover:scale-105 transition-transform"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="py-6 px-6 text-center text-gray-400">
                                    Tidak Ada Data
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default ProductList
