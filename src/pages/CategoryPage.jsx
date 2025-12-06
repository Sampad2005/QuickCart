import React from 'react';
import { ArrowLeft } from 'lucide-react';

const CategoryPage = ({ categoryName, goBack }) => {
  return (
    <div className="p-4">
      <button
        onClick={goBack}
        className="flex items-center text-emerald-600 font-semibold hover:text-emerald-700 transition-colors group mb-4"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Categories
      </button>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">{categoryName}</h1>
    </div>
  );
};

export default CategoryPage;
