import React from "react";
import { useState } from "react";
import { FaCartArrowDown } from "react-icons/fa";

const Navbar = ({ cartItem, removeItem }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const totalCartItems = cartItem.map((totItem) => totItem);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-3/4 max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">Carts List</h2>
            {cartItem.length === 0 ? (
              <p className="text-center text-slate-700">Your cart is empty.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {cartItem.map((prod) => (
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
                    <p className="text-slate-600 mb-4 font-medium">
                      ${prod.price}
                    </p>
                    <button
                      onClick={() => {
                        removeItem(prod.id);
                        alert("Product removed from cart!");
                        // closeModal();
                      }}
                      className="bg-red-600 text-white px-4 py-2 rounded-md"
                    >
                      Remove Item
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="bg-gray-400 text-white px-4 py-2 rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-sky-200 p-4 fixed w-full top-0 left-0 z-10">
        <nav className="container mx-auto flex justify-between items-center">
          <h2 className="text-3xl font-bold text-slate-700">Shoppy!</h2>
          <div className="relative cursor-pointer" onClick={openModal}>
            <p className="bg-slate-700 w-6 h-6 absolute rounded-full text-white flex items-center justify-center ml-4">
              {cartItem?.length}
            </p>
            <FaCartArrowDown className="mt-4 text-3xl text-slate-900" />
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
