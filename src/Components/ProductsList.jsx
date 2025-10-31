import React from "react";

const ProductsList = ({ product, addCartItem }) => {
  return (
    <div className="container mx-auto mt-10">
      <h1 className="text-slate-800 text-4xl font-bold mb-8 text-center">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {product.map((prod) => (
          <div
            key={prod.id}
            className="border p-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <img
              src={prod.image}
              alt={prod.title}
              className="w-full h-40 object-contain mb-4"
            />
            <h2 className="text-lg font-semibold mb-2 text-slate-700">
              {prod.title}
            </h2>
            <p className="text-slate-600 mb-4 font-medium">${prod.price}</p>
            <button onClick={()=>addCartItem(prod)} className="bg-sky-500 text-white px-4 py-2 rounded hover:bg-sky-600 cursor-pointer w-full">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;
