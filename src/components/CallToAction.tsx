import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import logoMeg from '@/assets/logo-meg.png';
const CallToAction = () => {
  return <section className="py-20 text-white bg-zinc-950">
      <div className="container-custom mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-serif">
              Prêt à transformer votre expérience visuelle ?
            </h2>
            <p className="text-lg mt-6 text-gray-200 max-w-lg">
              Rejoignez des milliers de clients satisfaits et découvrez pourquoi Minute Eye Glasses est le choix privilégié pour des lunettes de qualité, un service de maintenance fiable et des options de personnalisation uniques.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-minute-gold hover:bg-minute-gold/90 text-minute-blue">
                <Link to="/shop">
                  Acheter maintenant
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-minute-blue">
                <Link to="/contact">
                  Nous contacter
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-minute-gold/30 to-transparent rounded-full blur-3xl opacity-30"></div>
            <img src={logoMeg} alt="Lunettes élégantes" className="rounded-lg shadow-xl relative z-10" />
          </div>
        </div>
      </div>
    </section>;
};
export default CallToAction;