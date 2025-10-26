import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import logoMeg from '@/assets/logo-meg.png';
const Hero = () => {
  return <div className="relative overflow-hidden bg-gradient-to-r from-minute-blue to-blue-900 text-white">
      <div className="container-custom mx-auto py-24 relative z-10 bg-zinc-950">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-zinc-950">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif">
              Voyez le monde <span className="text-minute-gold">différemment</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-md">
              Des lunettes de qualité, personnalisées et entretenues pour une vision parfaite à tout moment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-minute-gold hover:bg-minute-gold/90 text-minute-blue">
                <Link to="/shop">
                  Découvrir la collection
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-minute-blue">
                <Link to="/custom">
                  Personnaliser
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="relative h-96 w-full bg-zinc-950">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-minute-gold/30 to-transparent rounded-full blur-3xl opacity-30"></div>
              <img alt="Lunettes élégantes" className="absolute inset-0 h-full w-full object-contain object-center rounded-lg animate-fade-in" src={logoMeg} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MCIgaGVpZ2h0PSI0MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBvcGFjaXR5PSIuMDUiPjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxNTAiIGN5PSI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjI1MCIgY3k9IjUwIiByPSI1Ii8+PGNpcmNsZSBjeD0iMzUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSI0NTAiIGN5PSI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjU1MCIgY3k9IjUwIiByPSI1Ii8+PGNpcmNsZSBjeD0iNjUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSI3NTAiIGN5PSI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijg1MCIgY3k9IjUwIiByPSI1Ii8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxMDUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxMTUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxMjUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxMzUwIiBjeT0iNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjE1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjI1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjM1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjQ1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjU1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjY1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijc1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijg1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijk1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjEwNTAiIGN5PSIxNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxMTUwIiBjeT0iMTUwIiByPSI1Ii8+PGNpcmNsZSBjeD0iMTI1MCIgY3k9IjE1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjEzNTAiIGN5PSIxNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjE1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjI1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjM1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjQ1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjU1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjY1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijc1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijg1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijk1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjEwNTAiIGN5PSIyNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxMTUwIiBjeT0iMjUwIiByPSI1Ii8+PGNpcmNsZSBjeD0iMTI1MCIgY3k9IjI1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjEzNTAiIGN5PSIyNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjE1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjI1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjM1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjQ1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjU1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjY1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijc1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijg1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9Ijk1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjEwNTAiIGN5PSIzNTAiIHI9IjUiLz48Y2lyY2xlIGN4PSIxMTUwIiBjeT0iMzUwIiByPSI1Ii8+PGNpcmNsZSBjeD0iMTI1MCIgY3k9IjM1MCIgcj0iNSIvPjxjaXJjbGUgY3g9IjEzNTAiIGN5PSIzNTAiIHI9IjUiLz48L2c+PC9zdmc+')]"></div>
    </div>;
};
export default Hero;