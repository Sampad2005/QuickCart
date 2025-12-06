import React from "react";
import { Star, Heart } from "lucide-react";

const Recommended = () => {
  const products = [
    { name: "Fresh Banana", price: 0.99, image: "🍌", rating: 4.5, color: "from-yellow-100 to-yellow-200" },
    { name: "Organic Milk", price: 3.49, image: "🥛", rating: 4.8, color: "from-blue-100 to-blue-200" },
    { name: "Brown Bread", price: 2.99, image: "🍞", rating: 4.3, color: "from-amber-100 to-amber-200" },
    { name: "Chicken Breast", price: 8.99, image: "🍗", rating: 4.6, color: "from-orange-100 to-orange-200" },
    { name: "Fresh Avocado", price: 1.99, image: "🥑", rating: 4.7, color: "from-green-100 to-green-200" },
    { name: "Blueberries", price: 4.49, image: "🫐", rating: 4.9, color: "from-purple-100 to-purple-200" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">

        <h3 className="text-3xl font-bold text-gray-900 mb-2">Recommended for You</h3>
        <p className="text-gray-600 mb-8">Based on your previous orders</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {products.map((p) => (
            <div
              key={p.name}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className={`bg-gradient-to-br ${p.color} h-32 flex items-center justify-center text-6xl relative`}>
                {p.image}
                <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
                </button>
              </div>

              <div className="p-4">
                <h4 className="text-base font-semibold text-gray-900 mb-1">{p.name}</h4>

                <div className="flex items-center mb-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-xs text-gray-600 ml-1">{p.rating}</span>
                </div>

                <p className="text-lg font-bold text-emerald-600 mb-3">${p.price.toFixed(2)}</p>

                <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-2.5 rounded-lg hover:shadow-lg transition-all font-medium text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Recommended;
