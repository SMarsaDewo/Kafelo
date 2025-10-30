import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const TablesPage = () => {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    const fetchTables = async () => {
      try {
        const res = await axios.get("http://localhost:5000/tables");
        setTables(res.data);
      } catch (error) {
        console.error("Error fetching tables:", error);
      }
    };
    fetchTables();
  }, []);

  return (
    <section className="py-10 px-4 bg-gray-900 text-gray-100 min-h-[70vh]">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">🍽️ Daftar Meja</h2>
          <Link to="/order-table">
            <button className="bg-yellow-500 hover:bg-yellow-400 px-5 py-2.5 rounded-lg text-white font-medium text-sm shadow transition-transform hover:scale-105">
              + Pesan Meja
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {tables.length > 0 ? (
            tables.map((table) => (
              <div
                key={table.id}
                className={`p-5 rounded-xl shadow-md border transition-transform hover:scale-105 ${
                  table.status === "available"
                    ? "bg-green-700/70 border-green-600"
                    : table.status === "occupied"
                    ? "bg-red-700/70 border-red-600"
                    : "bg-yellow-600/70 border-yellow-500"
                }`}
              >
                <h3 className="text-xl font-semibold mb-2">Meja #{table.number}</h3>
                <p className="capitalize text-gray-200">
                  Status: <span className="font-semibold">{table.status}</span>
                </p>
                <p className="text-sm text-gray-300 mt-1">
                  Pesanan: {table.orders?.length || 0} item
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center col-span-full">Belum ada data meja</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default TablesPage;
