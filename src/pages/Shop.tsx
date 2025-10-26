import React, { useState } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allProducts } from '@/data/products';

// Catégories d'opticiens
const opticianCategories = ["Tous les opticiens", "Opticiens certifiés", "Opticiens indépendants", "Chaînes d'optique"];

// Catégories de lunettes
const glassesCategories = ["Tous", "Optique", "Solaire", "Sport", "Luxe"];

const Shop = () => {
  const [selectedOpticianCategory, setSelectedOpticianCategory] = useState("Tous les opticiens");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [priceRange, setPriceRange] = useState({
    min: 0,
    max: 800
  });

  const filteredProducts = allProducts.filter(product => 
    (selectedCategory === "Tous" || product.category === selectedCategory) && 
    product.price >= priceRange.min && 
    product.price <= priceRange.max
  );

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <NavBar />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-black text-white py-16">
          <div className="container-custom mx-auto">
            <h1 className="text-4xl font-serif font-bold text-minute-gold">Notre Collection</h1>
            <p className="text-xl mt-4 max-w-xl text-white">
              Découvrez notre sélection de lunettes de qualité pour tous les styles et tous les besoins.
            </p>
            <div className="mt-6">
              <Button asChild className="bg-minute-gold hover:bg-minute-gold/90 text-black">
                <Link to="/try-on">
                  <Eye className="h-4 w-4 mr-2" />
                  Essayez virtuellement nos lunettes
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Shop Section */}
        <section className="py-16 bg-black">
          <div className="container-custom mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filtres */}
              <div className="bg-black p-6 rounded-lg border border-minute-gold h-fit">
                <h2 className="text-xl font-serif font-bold text-minute-gold mb-6">Filtres</h2>
                
                {/* Catégories d'opticiens */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3 text-minute-gold">Opticiens</h3>
                  <div className="space-y-2">
                    {opticianCategories.map(category => (
                      <div key={category} className="flex items-center">
                        <button 
                          className={`text-sm ${selectedOpticianCategory === category ? 'text-minute-gold font-medium' : 'text-gray-300'}`}
                          onClick={() => setSelectedOpticianCategory(category)}
                        >
                          {category}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Catégories de lunettes */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3 text-minute-gold">Types de lunettes</h3>
                  <div className="space-y-2">
                    {glassesCategories.map(category => (
                      <div key={category} className="flex items-center">
                        <button 
                          className={`text-sm ${selectedCategory === category ? 'text-minute-gold font-medium' : 'text-gray-300'}`}
                          onClick={() => setSelectedCategory(category)}
                        >
                          {category}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3 text-minute-gold">Prix</h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <input 
                      type="range" 
                      min="0" 
                      max="800" 
                      value={priceRange.max} 
                      onChange={e => setPriceRange({
                        ...priceRange,
                        max: Number(e.target.value)
                      })} 
                      className="w-full accent-minute-gold"
                    />
                  </div>
                  <div className="flex justify-between text-sm text-white">
                    <span className="text-minute-gold">0 TND</span>
                    <span>Max: {priceRange.max} TND</span>
                  </div>
                </div>
              </div>
              
              {/* Produits */}
              <div className="lg:col-span-3">
                {filteredProducts.length === 0 ? (
                  <div className="bg-black p-8 rounded-lg border border-minute-gold text-center">
                    <h3 className="text-xl font-medium text-minute-gold mb-2">Aucun produit trouvé</h3>
                    <p className="text-white">Essayez de modifier vos filtres pour voir plus de produits.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                      <Card key={product.id} className="overflow-hidden transition-all duration-300 hover:shadow-xl bg-black border border-minute-gold">
                        <div className="relative h-56 overflow-hidden group">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                          />
                          <div className="absolute top-2 right-2 bg-minute-gold text-black text-xs py-1 px-2 rounded-full">
                            {product.category}
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                            <Button variant="secondary" size="sm" className="bg-white text-black hover:bg-minute-gold hover:text-black">
                              <Eye className="h-4 w-4 mr-2" /> Aperçu
                            </Button>
                          </div>
                        </div>
                        <CardHeader className="pb-0">
                          <h3 className="font-serif font-bold text-xl text-minute-gold">{product.name}</h3>
                        </CardHeader>
                        <CardContent className="pb-0">
                          <p className="text-gray-300 text-sm line-clamp-2">{product.description}</p>
                          <p className="text-minute-gold font-bold text-lg mt-2">{product.price.toFixed(2)} TND</p>
                        </CardContent>
                        <CardFooter>
                          <div className="flex justify-between items-center w-full">
                            <Button asChild variant="outline" size="sm" className="border-minute-gold text-minute-gold hover:bg-minute-gold hover:text-black">
                              <Link to={`/product/${product.id}`}>
                                Détails
                              </Link>
                            </Button>
                            <Button className="bg-minute-gold hover:bg-minute-gold/80 text-black" size="sm">
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Ajouter
                            </Button>
                          </div>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
