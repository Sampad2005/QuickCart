import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Recommended from './components/Recommended';
import Footer from './components/Footer';
import CategoryPage from './pages/CategoryPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="bg-white min-h-screen pb-20 md:pb-0">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={
            selectedCategory ? (
              <CategoryPage categoryName={selectedCategory} goBack={() => setSelectedCategory(null)} />
            ) : (
              <>
                <Hero />
                <Categories onCategorySelect={setSelectedCategory} />
                <Recommended />
              </>
            )
          } />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
