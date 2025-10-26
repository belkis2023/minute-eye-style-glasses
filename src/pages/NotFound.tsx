
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import logoMeg from "@/assets/logo-meg.png";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <div className="flex-grow flex items-center justify-center bg-minute-light py-16">
        <div className="text-center max-w-lg px-4">
          <div className="flex justify-center mb-6">
            <img src={logoMeg} alt="Minute Eye Glasses Logo" className="h-24 w-auto opacity-25" />
          </div>
          <h1 className="text-5xl font-bold font-serif text-minute-blue mb-6">404</h1>
          <h2 className="text-2xl font-serif text-minute-blue mb-4">Oops! Page introuvable</h2>
          <p className="text-gray-600 mb-8">
            Nous ne trouvons pas la page que vous recherchez. Elle a peut-être été déplacée ou supprimée.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-minute-blue hover:bg-minute-gold">
              <Link to="/">
                Retour à l'accueil
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/shop">
                Voir notre collection
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
