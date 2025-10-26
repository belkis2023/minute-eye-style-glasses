
import React from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
const MaintenanceService = () => {
  const services = [{
    title: "Réparation de montures",
    description: "Réparation professionnelle de montures cassées ou endommagées. Nos techniciens qualifiés peuvent réparer les branches, les ponts et autres parties des lunettes.",
    price: "À partir de 89,99 TND",
    image: "https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    title: "Remplacement de verres",
    description: "Remplacement de verres rayés ou cassés par des verres neufs de haute qualité, adaptés à votre prescription et à votre monture.",
    price: "À partir de 149,99 TND",
    image: "https://images.unsplash.com/photo-1627382914068-c3a7ccd899d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    title: "Ajustement et alignement",
    description: "Service d'ajustement précis pour assurer un confort optimal et une vision parfaite. Idéal pour des lunettes déformées ou mal ajustées.",
    price: "À partir de 59,99 TND",
    image: "https://images.unsplash.com/photo-1587334207809-304d7076fab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    title: "Nettoyage professionnel",
    description: "Nettoyage en profondeur de vos lunettes avec des équipements professionnels pour éliminer toutes les saletés, graisses et résidus.",
    price: "À partir de 44,99 TND",
    image: "https://images.unsplash.com/photo-1560584445-b8e8c77fc2af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }];
  const steps = [{
    number: "01",
    title: "Prise de rendez-vous",
    description: "Réservez un créneau en ligne ou par téléphone pour faire examiner vos lunettes par nos experts."
  }, {
    number: "02",
    title: "Diagnostic",
    description: "Nos techniciens examinent vos lunettes et vous proposent les meilleures solutions de maintenance ou réparation."
  }, {
    number: "03",
    title: "Service",
    description: "Nos experts réalisent les réparations ou l'entretien nécessaire avec précision et professionnalisme."
  }, {
    number: "04",
    title: "Satisfaction",
    description: "Vous récupérez vos lunettes comme neuves, avec une garantie sur les réparations effectuées."
  }];
  return <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="text-white py-16 bg-stone-950">
          <div className="container-custom mx-auto">
            <h1 className="text-4xl font-serif font-bold text-minute-gold">Maintenance & Réparation</h1>
            <p className="text-xl mt-4 max-w-xl text-minute-gold">
              Prolongez la durée de vie de vos lunettes avec nos services de maintenance professionnels.
            </p>
          </div>
        </div>
        
        {/* Introduction */}
        <section className="py-16 bg-zinc-950">
          <div className="container-custom mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-serif font-bold mb-6 text-minute-gold">
                  Pourquoi entretenir vos lunettes ?
                </h2>
                <p className="mb-4 text-minute-gold">
                  Des lunettes bien entretenues durent plus longtemps et assurent une vision optimale. Notre équipe de techniciens qualifiés est là pour prolonger la durée de vie de vos lunettes préférées.
                </p>
                <p className="mb-6 text-minute-gold">
                  Que ce soit pour une simple réparation, un ajustement ou un nettoyage en profondeur, nous garantissons un travail de qualité et un service rapide.
                </p>
                <Button className="bg-minute-blue hover:bg-minute-gold">
                  Prendre rendez-vous
                </Button>
              </div>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1587334207809-304d7076fab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Maintenance de lunettes" className="rounded-lg shadow-xl" />
                <div className="absolute -bottom-6 -right-6 bg-minute-gold text-minute-blue p-4 rounded-lg shadow-lg">
                  <p className="font-bold text-lg">Service express</p>
                  <p className="text-sm">Réparations urgentes en 1h</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Services de maintenance */}
        <section className="py-16 bg-zinc-950">
          <div className="container-custom mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-12 text-minute-gold">
              Nos services de maintenance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="h-full">
                      <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="md:col-span-2 p-6">
                      <h3 className="text-xl font-serif font-bold mb-2 text-minute-gold">{service.title}</h3>
                      <p className="mb-4 text-minute-gold">{service.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-minute-gold font-bold">{service.price}</span>
                        <Button variant="outline" className="border-minute-blue text-minute-blue hover:bg-minute-blue hover:text-white">
                          Réserver
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>
        </section>
        
        {/* Process */}
        <section className="py-16 bg-zinc-950">
          <div className="container-custom mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-12 text-minute-gold">
              Notre processus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-minute-gold transition-colors duration-300">
                  <div className="text-3xl font-bold text-minute-gold mb-4">{step.number}</div>
                  <h3 className="text-xl font-serif font-bold mb-3 text-minute-gold">{step.title}</h3>
                  <p className="text-minute-gold">{step.description}</p>
                </div>)}
            </div>
          </div>
        </section>
        
        {/* Call to action */}
        <section className="py-16 text-white bg-zinc-950">
          <div className="container-custom mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold mb-6">
              Prêt à donner une seconde vie à vos lunettes ?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Prenez rendez-vous dès aujourd'hui et bénéficiez de 15% de réduction sur votre première maintenance.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-minute-gold hover:bg-minute-gold/90 text-minute-blue">
                Prendre rendez-vous
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-minute-blue">
                Contactez-nous
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default MaintenanceService;
