<div className="flex justify-between items-center mb-6">
  <h2 className="text-2xl font-semibold">📦 Product List</h2>

  <div className="flex gap-3">
    <Link to="/add">
      <button
        type="button"
        className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-lg text-white font-medium text-sm shadow transition-transform hover:scale-105"
      >
        + Add Product
      </button>
    </Link>

    <Link to="/cards">
      <button
        type="button"
        className="bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-lg text-white font-medium text-sm shadow transition-transform hover:scale-105"
      >
        View Product
      </button>
    </Link>

    <Link to="/tables">
      <button
        type="button"
        className="bg-green-600 hover:bg-green-500 px-5 py-2.5 rounded-lg text-white font-medium text-sm shadow transition-transform hover:scale-105"
      >
        Lihat Meja
      </button>
    </Link>

    <Link to="/order-table">
      <button
        type="button"
        className="bg-yellow-500 hover:bg-yellow-400 px-5 py-2.5 rounded-lg text-white font-medium text-sm shadow transition-transform hover:scale-105"
      >
        Pesan Meja
      </button>
    </Link>
  </div>
</div>
