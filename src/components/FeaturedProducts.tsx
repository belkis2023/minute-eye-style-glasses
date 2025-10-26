
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ShoppingCart } from 'lucide-react';

// Exemple de produits
const products = [{
  id: 1,
  name: "Classic Elite",
  description: "Monture élégante en acétate avec verres anti-lumière bleue",
  price: 449.99,
  image: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
}, {
  id: 2,
  name: "Urban Light",
  description: "Design léger et moderne pour un confort optimal toute la journée",
  price: 389.99,
  image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
}, {
  id: 3,
  name: "Aviator Pro",
  description: "Inspiré du style aviateur classique avec protection UV renforcée",
  price: 509.99,
  image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
}, {
  id: 4,
  name: "Designer Round",
  description: "Monture ronde tendance avec finition premium et verres polarisés",
  price: 569.99,
  image: "https://images.unsplash.com/photo-1483412468200-72182dbbc544?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
}];
const FeaturedProducts = () => {
  return <section className="py-20 bg-zinc-950">
      <div className="container-custom mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-minute-gold">Notre Collection</h2>
          <p className="text-lg mt-4 max-w-2xl mx-auto text-minute-gold">
            Découvrez nos modèles les plus populaires alliant style, confort et qualité visuelle exceptionnelle.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => <Card key={product.id} className="overflow-hidden transition-all duration-300 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden group">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <Button variant="secondary" size="sm" className="bg-white text-minute-blue hover:bg-minute-gold hover:text-white">
                    Aperçu rapide
                  </Button>
                </div>
              </div>
              <CardHeader className="pb-0">
                <h3 className="font-serif font-bold text-xl text-zinc-950">{product.name}</h3>
              </CardHeader>
              <CardContent className="pb-0">
                <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
                <p className="text-minute-gold font-bold text-lg mt-2">{product.price.toFixed(2)} TND</p>
              </CardContent>
              <CardFooter>
                <div className="flex justify-between items-center w-full">
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/product/${product.id}`}>
                      Détails
                    </Link>
                  </Button>
                  <Button className="bg-minute-blue hover:bg-minute-gold" size="sm">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Ajouter
                  </Button>
                </div>
              </CardFooter>
            </Card>)}
        </div>
        
        <div className="mt-16 text-center">
          <Button asChild size="lg" className="bg-minute-blue hover:bg-minute-gold">
            <Link to="/shop">
              Voir toute la collection
            </Link>
          </Button>
        </div>
      </div>
    </section>;
};
export default FeaturedProducts;
