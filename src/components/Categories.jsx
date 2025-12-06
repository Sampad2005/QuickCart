import React from "react";
import { ArrowRight } from "lucide-react";

const Categories = ({ onCategorySelect }) => {
  const categories = [
    { name: "Fruits & Vegetables", icon: "🥬", color: "from-green-400 to-emerald-500" },
    { name: "Dairy & Eggs", icon: "🥛", color: "from-blue-400 to-cyan-500" },
    { name: "Meat & Fish", icon: "🍖", color: "from-red-400 to-pink-500" },
    { name: "Bakery", icon: "🍞", color: "from-amber-400 to-orange-500" },
    { name: "Snacks", icon: "🍿", color: "from-purple-400 to-pink-500" },
    { name: "Beverages", icon: "🧃", color: "from-teal-400 to-cyan-500" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">

        <div className="flex justify-between items-center mb-8">
          <h3 className="text-3xl font-bold text-gray-900">Shop by Category</h3>

          <button className="flex items-center text-emerald-600 font-semibold hover:text-emerald-700 transition-colors group">
            View All
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((c) => (
            <div
              key={c.name}
              className={`group block rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br ${c.color} cursor-pointer`}
              onClick={() => onCategorySelect(c.name)}
            >
              <div className="p-6 h-36 flex flex-col items-center justify-center text-white relative">
                <div className="text-5xl mb-2 transition-transform duration-300 group-hover:scale-110">
                  {c.icon}
                </div>
                <p className="font-semibold text-sm text-center">{c.name}</p>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;
