import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Banner from './components/Banner';
import ProductCard from './components/ProductCard';

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Classic Burger',
    category: 'Burgers',
    description: 'Un burger juteux avec du fromage, salade et sauce spéciale.',
    price: 8.99,
    image: '/images/Classic burger.png',
  },
  {
    id: 2,
    name: 'Double Cheeseburger Feast',
    category: 'Burgers',
    description: 'Double steak pur bœuf, double cheddar fondu et bacon croustillant.',
    price: 11.99,
    image: '/images/Double Cheeseburger Feast.png',
  },
  {
    id: 3,
    name: 'Rustic Margherita Pizza',
    category: 'Pizza',
    description: 'Sauce tomate fraîche, mozzarella crémeuse, basilic et huile d\'olive.',
    price: 10.99,
    image: '/images/Rustic Margherita Pizza.png',
  },
  {
    id: 4,
    name: 'Cheesy Pizza',
    category: 'Pizza',
    description: 'Mélange savoureux de 4 fromages italiens fondus au four.',
    price: 12.50,
    image: '/images/Cheesy Pizza.png',
  },
  {
    id: 5,
    name: 'Creamy Alfredo Pasta',
    category: 'Pasta',
    description: 'Pâtes crémeuses préparées avec du parmesan affiné et herbes fraîches.',
    price: 9.99,
    image: '/images/Creamy Alfredo Pasta.png',
  },
  {
    id: 6,
    name: 'Grilled Chicken Salad',
    category: 'Pasta',
    description: 'Salade fraîche avec émincé de poulet grillé et sauce délicate.',
    price: 8.50,
    image: '/images/Grilled Chicken Salad.png',
  },
  {
    id: 7,
    name: 'Chocolate Cake',
    category: 'Desserts',
    description: 'Gâteau au chocolat fondant et son délicieux coulis maison.',
    price: 5.99,
    image: '/images/Chocolate Cake.png',
  },
  {
    id: 8,
    name: 'Lemonade with Mint',
    category: 'Drinks',
    description: 'Limonade fraîche maison avec feuilles de menthe et citron pressé.',
    price: 3.99,
    image: '/images/Lemonade with Mint.png',
  },
  {
    id: 9,
    name: 'Chilled Cola with Lemon',
    category: 'Drinks',
    description: 'Soda rafraîchissant servi glacé avec une rondelle de citron jaune.',
    price: 2.99,
    image: '/images/Chilled Cola with Lemon.png',
  },
];

const CATEGORIES = ['All', 'Burgers', 'Pizza', 'Pasta', 'Desserts', 'Drinks'];

function App() {
  const [products] = useState(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const search = searchTerm.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    const matchSearch =
      !search ||
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    if (search) {
      return matchSearch;
    }

    return (
      selectedCategory === 'All' ||
      product.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  });

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSearchTerm('');
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-body text-body">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          
          <div className="col-12 col-md-3 col-xl-2 px-0">
            <Sidebar
              categories={CATEGORIES}
              selectedCategory={selectedCategory}
              setSelectedCategory={handleCategorySelect}
            />
          </div>

          <main className="col-12 col-md-9 col-xl-10 p-3 p-md-4">
            <Banner />

            <div className="d-flex align-items-center justify-content-between mb-4">
              <h2 className="h4 fw-bold mb-0">
                {search ? `Résultats pour "${searchTerm}"` : (selectedCategory === 'All' ? 'Nos produits' : selectedCategory)}
              </h2>
              <span className="badge bg-secondary-subtle text-secondary-emphasis rounded-pill px-3 py-2">
                {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}
              </span>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-5 my-5">
                <div className="fs-1 mb-2">🔍</div>
                <h5 className="fw-bold">Aucun plat trouvé</h5>
                <p className="text-secondary small">
                  Essayez de sélectionner une autre catégorie ou de modifier votre recherche.
                </p>
                <button
                  type="button"
                  className="btn btn-warning rounded-pill px-4 text-white fw-semibold"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchTerm('');
                  }}
                >
                  Afficher tous les produits
                </button>
              </div>
            )}
          </main>

        </div>
      </div>

      <footer className="py-3 text-center border-top mt-auto text-secondary small">
        <p className="mb-0">© 2026 Food App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
