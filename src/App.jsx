import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Recommended from './components/Recommended';
import Footer from './components/Footer';
import CategoryPage from './pages/CategoryPage';

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="bg-white min-h-screen pb-20 md:pb-0">
      <Header />
      <main>
        {selectedCategory ? (
          <CategoryPage categoryName={selectedCategory} goBack={() => setSelectedCategory(null)} />
        ) : (
          <>
            <Hero />
            <Categories onCategorySelect={setSelectedCategory} />
            <Recommended />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
