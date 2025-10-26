import React from 'react';
import { Link } from 'react-router-dom';
import { Glasses, Wrench, PenTool } from 'lucide-react';
import { Button } from '@/components/ui/button';
const ServiceSection = () => {
  const services = [{
    title: "Vente de Lunettes",
    description: "Découvrez notre collection exclusive de montures et verres de qualité supérieure pour tous les styles et tous les besoins.",
    icon: <Glasses className="h-10 w-10 text-minute-blue py-0 rounded-md" />,
    link: "/shop",
    buttonText: "Voir la collection",
    bgImage: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
  }, {
    title: "Maintenance",
    description: "Service d'entretien et de réparation pour prolonger la durée de vie de vos lunettes et maintenir une vision parfaite.",
    icon: <Wrench className="h-10 w-10 text-minute-blue" />,
    link: "/maintenance",
    buttonText: "Découvrir le service",
    bgImage: "https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1476&q=80"
  }, {
    title: "Personnalisation",
    description: "Créez des lunettes uniques qui vous ressemblent avec notre service de personnalisation sur mesure.",
    icon: <PenTool className="h-10 w-10 text-minute-blue" />,
    link: "/custom",
    buttonText: "Personnaliser",
    bgImage: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
  }];
  return <section className="py-20 bg-zinc-950">
      <div className="container-custom mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-minute-gold">Nos Services</h2>
          <p className="text-lg mt-4 max-w-2xl mx-auto text-minute-gold">
            Découvrez l'ensemble des services proposés par Minute Eye Glasses pour vous offrir une expérience visuelle exceptionnelle.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => <div key={index} className="service-card group" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(${service.bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
              <div className="flex flex-col h-full">
                <div className="mb-6 flex items-center justify-center bg-white rounded-full p-4 w-20 h-20 shadow-md group-hover:bg-minute-gold transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-minute-blue group-hover:text-minute-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-8 flex-grow">
                  {service.description}
                </p>
                <Button asChild className="bg-minute-blue hover:bg-minute-gold text-white transition-colors duration-300">
                  <Link to={service.link}>
                    {service.buttonText}
                  </Link>
                </Button>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default ServiceSection;