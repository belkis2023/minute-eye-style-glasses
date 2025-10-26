import React, { useState } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
const CustomGlasses = () => {
  const [selectedFrame, setSelectedFrame] = useState("round");
  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedMaterial, setSelectedMaterial] = useState("acetate");
  const frames = [{
    id: "round",
    name: "Round",
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    id: "square",
    name: "Square",
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    id: "cat-eye",
    name: "Cat Eye",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    id: "aviator",
    name: "Aviator",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }];
  const colors = [{
    id: "black",
    name: "Noir",
    hex: "#000000"
  }, {
    id: "tortoise",
    name: "Écaille",
    hex: "#8B4513"
  }, {
    id: "clear",
    name: "Transparent",
    hex: "#F5F5F5"
  }, {
    id: "blue",
    name: "Bleu",
    hex: "#1A365D"
  }, {
    id: "red",
    name: "Rouge",
    hex: "#9B2C2C"
  }];
  const materials = [{
    id: "acetate",
    name: "Acétate",
    description: "Légère et durable, idéale pour les montures colorées et texturées."
  }, {
    id: "metal",
    name: "Métal",
    description: "Élégante et résistante, parfaite pour un look raffiné et intemporel."
  }, {
    id: "titanium",
    name: "Titane",
    description: "Ultra-légère et hypoallergénique, confort optimal garanti."
  }, {
    id: "wood",
    name: "Bois",
    description: "Naturelle et unique, chaque paire a son propre caractère."
  }];
  const lensOptions = [{
    id: "standard",
    name: "Standard",
    description: "Verres de base adaptés à votre prescription",
    price: "Inclus"
  }, {
    id: "blue-light",
    name: "Anti-lumière bleue",
    description: "Protection contre la fatigue oculaire liée aux écrans",
    price: "+30€"
  }, {
    id: "photochromic",
    name: "Photochromiques",
    description: "S'adaptent à la luminosité, clairs en intérieur et foncés au soleil",
    price: "+50€"
  }, {
    id: "polarized",
    name: "Polarisés",
    description: "Réduction des reflets et amélioration des contrastes",
    price: "+60€"
  }];
  const steps = [{
    number: "01",
    title: "Personnalisation",
    description: "Créez vos lunettes idéales en choisissant forme, couleur et matériaux."
  }, {
    number: "02",
    title: "Mesures",
    description: "Nous prenons vos mesures précises pour un ajustement parfait."
  }, {
    number: "03",
    title: "Fabrication",
    description: "Nos artisans fabriquent vos lunettes personnalisées avec soin."
  }, {
    number: "04",
    title: "Livraison",
    description: "Recevez vos lunettes uniques, parfaitement adaptées à votre style."
  }];
  return <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="text-white py-16 bg-zinc-950">
          <div className="container-custom mx-auto">
            <h1 className="text-4xl font-serif font-bold text-minute-gold">Personnalisez vos lunettes</h1>
            <p className="text-xl mt-4 max-w-xl text-zinc-100">
              Créez des lunettes uniques qui vous ressemblent avec notre service de personnalisation sur mesure.
            </p>
          </div>
        </div>
        
        {/* Introduction */}
        <section className="py-16 bg-zinc-950">
          <div className="container-custom mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-minute-gold">
                L'art de la personnalisation
              </h2>
              <p className="text-lg mt-4 max-w-2xl mx-auto text-zinc-100">
                Chaque visage est unique, vos lunettes devraient l'être aussi. Découvrez notre service de personnalisation qui vous permet de créer des lunettes entièrement adaptées à votre style et à vos besoins.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-minute-gold transition-colors duration-300">
                  <div className="text-3xl font-bold text-minute-gold mb-4">{step.number}</div>
                  <h3 className="text-xl font-serif font-bold mb-3 text-minute-gold">{step.title}</h3>
                  <p className="text-zinc-100">{step.description}</p>
                </div>)}
            </div>
          </div>
        </section>
        
        {/* Custom Builder */}
        <section className="py-16 bg-zinc-950">
          <div className="container-custom mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-12 text-minute-gold">
              Créez vos lunettes personnalisées
            </h2>
            
            <Tabs defaultValue="frame" className="w-full">
              <TabsList className="grid grid-cols-4 mb-8">
                <TabsTrigger value="frame" className="bg-minute-gold">Forme</TabsTrigger>
                <TabsTrigger value="color" className="bg-minute-gold">Couleur</TabsTrigger>
                <TabsTrigger value="material" className="bg-minute-gold">Matériau</TabsTrigger>
                <TabsTrigger value="lens" className="bg-minute-gold">Verres</TabsTrigger>
              </TabsList>
              
              <TabsContent value="frame" className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-serif font-bold text-minute-blue mb-6">Choisissez votre forme de monture</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {frames.map(frame => <Card key={frame.id} className={`cursor-pointer transition-all overflow-hidden ${selectedFrame === frame.id ? 'ring-2 ring-minute-gold' : ''}`} onClick={() => setSelectedFrame(frame.id)}>
                      <div className="h-40 overflow-hidden">
                        <img src={frame.image} alt={frame.name} className="h-full w-full object-cover" />
                      </div>
                      <CardContent className="p-4">
                        <h4 className={`text-center font-medium ${selectedFrame === frame.id ? 'text-minute-gold' : 'text-minute-blue'}`}>
                          {frame.name}
                        </h4>
                      </CardContent>
                    </Card>)}
                </div>
              </TabsContent>
              
              <TabsContent value="color" className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-serif font-bold text-minute-blue mb-6">Sélectionnez la couleur</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                  {colors.map(color => <div key={color.id} className={`cursor-pointer transition-all ${selectedColor === color.id ? 'ring-2 ring-minute-gold p-1' : 'p-2'}`} onClick={() => setSelectedColor(color.id)}>
                      <div className="h-20 rounded-lg flex items-end justify-center p-2" style={{
                    backgroundColor: color.hex
                  }}>
                        <span className="bg-white px-3 py-1 rounded-full text-sm">
                          {color.name}
                        </span>
                      </div>
                    </div>)}
                </div>
              </TabsContent>
              
              <TabsContent value="material" className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-serif font-bold text-minute-blue mb-6">Choisissez le matériau</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {materials.map(material => <div key={material.id} className={`cursor-pointer border rounded-lg p-4 transition-all ${selectedMaterial === material.id ? 'border-minute-gold bg-minute-gold/5' : 'border-gray-200'}`} onClick={() => setSelectedMaterial(material.id)}>
                      <h4 className="font-medium text-lg text-minute-blue mb-1">{material.name}</h4>
                      <p className="text-gray-600 text-sm">{material.description}</p>
                    </div>)}
                </div>
              </TabsContent>
              
              <TabsContent value="lens" className="p-6 rounded-lg shadow-md bg-zinc-950">
                <h3 className="text-xl font-serif font-bold mb-6 text-minute-gold">Options de verres</h3>
                <div className="space-y-4">
                  {lensOptions.map(option => <div key={option.id} className="border border-gray-200 rounded-lg p-4 hover:border-minute-blue cursor-pointer">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium text-minute-gold">{option.name}</h4>
                          <p className="text-sm text-zinc-100">{option.description}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-minute-gold font-bold">{option.price}</span>
                          <Button variant="outline" size="sm" className="ml-4 border-minute-blue text-minute-blue hover:bg-minute-blue hover:text-white">
                            Sélectionner
                          </Button>
                        </div>
                      </div>
                    </div>)}
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="mt-12 flex justify-center">
              <Button className="bg-minute-blue hover:bg-minute-gold text-white" size="lg">
                Finaliser la personnalisation
              </Button>
            </div>
          </div>
        </section>
        
        {/* Testimonials */}
        <section className="py-16 bg-zinc-950">
          <div className="container-custom mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-12 text-minute-gold">
              Ils ont personnalisé leurs lunettes
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-lg bg-minute-gold">
                <div className="flex items-center mb-4 bg-minute-gold">
                  <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="Témoignage client" className="h-12 w-12 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-bold text-zinc-950">Marie L.</h4>
                    <p className="text-sm text-zinc-950">Designer</p>
                  </div>
                </div>
                <p className="text-zinc-100">
                  "J'ai pu créer des lunettes qui correspondent exactement à mon style unique. Le processus de personnalisation était simple et le résultat est magnifique !"
                </p>
              </div>
              
              <div className="p-6 rounded-lg bg-minute-gold">
                <div className="flex items-center mb-4">
                  <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Témoignage client" className="h-12 w-12 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-bold text-zinc-950">Thomas D.</h4>
                    <p className="text-gray-600 text-sm">Architecte</p>
                  </div>
                </div>
                <p className="text-gray-100">
                  "La qualité des matériaux et la précision du travail sont impressionnantes. Mes lunettes personnalisées sont confortables et parfaitement adaptées à mon visage."
                </p>
              </div>
              
              <div className="p-6 rounded-lg bg-minute-gold">
                <div className="flex items-center mb-4">
                  <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Témoignage client" className="h-12 w-12 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-bold text-zinc-950">Sophie M.</h4>
                    <p className="text-sm text-zinc-950">Photographe</p>
                  </div>
                </div>
                <p className="text-zinc-100">
                  "J'ai choisi des verres photochromiques avec une monture en bois unique. Ces lunettes sont devenues ma signature et j'adore les compliments que je reçois !"
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to action */}
        <section className="py-16 text-white bg-zinc-950">
          <div className="container-custom mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold mb-6">
              Prêt à créer vos lunettes de rêve ?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Commencez dès maintenant ou prenez rendez-vous avec l'un de nos experts pour des conseils personnalisés.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-minute-gold hover:bg-minute-gold/90 text-minute-blue">
                Commencer la personnalisation
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-minute-blue">
                Prendre rendez-vous
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default CustomGlasses;