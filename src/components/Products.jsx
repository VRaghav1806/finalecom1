import { Link } from "react-router-dom";
import { products } from "../utils/api";

export default function Products({ setCart, cart }) {
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(p => (
          <div key={p._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <div className="p-4">
              <img 
                src={p.image} 
                alt={p.name} 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{p.name}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{p.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-indigo-600">₹{p.price}</span>
                <div className="flex space-x-2">
                  <Link 
                    to={`/product/${p._id}`}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-2 rounded-lg font-medium transition duration-300"
                  >
                    View Details
                  </Link>
                  <button 
                    onClick={() => addToCart(p)}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition duration-300 flex items-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}