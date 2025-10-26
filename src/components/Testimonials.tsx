import React from 'react';

// Exemple de témoignages
const testimonials = [{
  id: 1,
  name: "Sophie Martin",
  role: "Designer",
  content: "J'adore mes nouvelles lunettes personnalisées ! Le service était impeccable et les conseils très professionnels. Je recommande vivement Minute Eye Glasses à tous ceux qui cherchent des lunettes de qualité.",
  image: "https://randomuser.me/api/portraits/women/1.jpg"
}, {
  id: 2,
  name: "Thomas Dubois",
  role: "Architecte",
  content: "Après avoir cassé mes lunettes, le service de maintenance m'a sauvé la vie ! Réparation rapide et parfaite, comme neuves. Un grand merci à toute l'équipe !",
  image: "https://randomuser.me/api/portraits/men/2.jpg"
}, {
  id: 3,
  name: "Emma Lefèvre",
  role: "Professeure",
  content: "La qualité des verres est exceptionnelle. Je passe des heures à lire et corriger des copies, et mes yeux sont beaucoup moins fatigués qu'avant. Un investissement qui en vaut vraiment la peine.",
  image: "https://randomuser.me/api/portraits/women/3.jpg"
}];
const Testimonials = () => {
  return <section className="py-20 bg-gradient-to-b from-minute-light to-white bg-gray-950">
      <div className="container-custom mx-auto bg-gray-950">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-minute-gold">Ce que nos clients disent</h2>
          <p className="text-lg mt-4 max-w-2xl mx-auto text-minute-gold">
            La satisfaction de nos clients est notre priorité. Découvrez leurs expériences avec Minute Eye Glasses.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(testimonial => <div key={testimonial.id} className="service-card p-8">
              <div className="flex items-center mb-6">
                <img src={testimonial.image} alt={testimonial.name} className="h-14 w-14 rounded-full object-cover mr-4 border-2 border-minute-gold" />
                <div>
                  <h4 className="font-bold text-lg text-minute-blue">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="relative">
                <svg className="absolute -top-4 -left-2 h-8 w-8 text-minute-gold/20" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
                <p className="text-gray-600 relative pl-6">{testimonial.content}</p>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Testimonials;