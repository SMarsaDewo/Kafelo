import React, { useEffect, useState } from "react";
import axios from "axios";

export default function OrderTablePage() {
  const [tables, setTables] = useState([]);

  // Ambil data meja dari backend
  useEffect(() => {
    const fetchTables = async () => {
      try {
        const res = await axios.get("http://localhost:5000/tables");
        setTables(res.data);
      } catch (error) {
        console.error("Gagal memuat meja:", error);
      }
    };
    fetchTables();
  }, []);

  const handleSelectTable = (tableId, number) => {
    alert(`Anda memilih Meja ${number}`);
    // TODO: nanti bisa diarahkan ke halaman order detail
  };

  return (
    <section className="min-h-screen bg-gray-900 text-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">🍽️ Pilih Meja</h1>
        <p className="text-gray-400">
          Silakan pilih meja yang tersedia untuk melakukan pesanan.
        </p>
      </div>

      {/* Grid daftar meja */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {tables.length > 0 ? (
          tables.map((table) => (
            <div
              key={table.id}
              className={`p-6 rounded-2xl shadow-md text-center border
                ${
                  table.status === "available"
                    ? "bg-emerald-600/10 border-emerald-500 hover:bg-emerald-600/20"
                    : table.status === "occupied"
                    ? "bg-red-600/10 border-red-500 opacity-60"
                    : "bg-yellow-600/10 border-yellow-500 opacity-70"
                } transition`}
            >
              <h2 className="text-2xl font-bold mb-3">Meja {table.number}</h2>
              <p
                className={`text-sm font-semibold mb-4 ${
                  table.status === "available"
                    ? "text-emerald-400"
                    : table.status === "occupied"
                    ? "text-red-400"
                    : "text-yellow-400"
                }`}
              >
                {table.status === "available"
                  ? "Tersedia"
                  : table.status === "occupied"
                  ? "Sedang Digunakan"
                  : "Dipesan"}
              </p>
              <button
                disabled={table.status !== "available"}
                onClick={() => handleSelectTable(table.id, table.number)}
                className={`px-5 py-2 rounded-lg font-medium text-sm shadow-md transition
                  ${
                    table.status === "available"
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                      : "bg-gray-700 text-gray-400 cursor-not-allowed"
                  }`}
              >
                Pilih Meja
              </button>
            </div>
          ))
        ) : (
          <p className="col-span-full text-gray-400 text-center">
            Tidak ada data meja tersedia.
          </p>
        )}
      </div>
    </section>
  );
}
