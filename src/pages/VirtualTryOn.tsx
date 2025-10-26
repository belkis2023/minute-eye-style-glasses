
import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, CameraOff, ShoppingCart, ZoomIn, ZoomOut } from 'lucide-react';
import { allProducts } from '@/data/products';

const VirtualTryOn = () => {
  const { productId } = useParams<{ productId?: string }>();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(
    productId ? allProducts.find(p => p.id === parseInt(productId)) || allProducts[0] : allProducts[0]
  );
  const [activeTab, setActiveTab] = useState<string>("camera");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [glassesScale, setGlassesScale] = useState(100);
  const [glassesPosition, setGlassesPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Images échantillons pour l'essai virtuel
  const sampleImages = [
    "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ];

  // Activer la caméra
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "user" } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
        toast.success("Caméra activée");
      }
    } catch (error) {
      console.error("Erreur d'accès à la caméra:", error);
      toast.error("Impossible d'accéder à la caméra. Vérifiez les permissions.");
      setActiveTab("samples");
    }
  };

  // Désactiver la caméra
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraActive(false);
    }
  };

  // Prendre une photo
  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      
      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        setCapturedImage(canvas.toDataURL("image/png"));
        toast.success("Photo capturée");
      }
    }
  };

  // Utiliser une image d'exemple
  const useSampleImage = (url: string) => {
    setCapturedImage(url);
    toast.success("Image d'exemple sélectionnée");
  };

  // Gestion du glissement des lunettes
  const handleMouseDown = (e: React.MouseEvent) => {
    if (capturedImage) {
      setIsDragging(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && capturedImage) {
      const container = e.currentTarget as HTMLDivElement;
      const rect = container.getBoundingClientRect();
      
      // Calculer la position relative dans le conteneur
      const x = e.clientX - rect.left - (container.offsetWidth / 2);
      const y = e.clientY - rect.top - 100; // Ajustement pour que les lunettes soient près des yeux
      
      setGlassesPosition({ x, y });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Changer d'onglet
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === "camera" && !isCameraActive) {
      startCamera();
    } else if (tab !== "camera" && isCameraActive) {
      stopCamera();
    }
  };

  // Nettoyage lors du démontage du composant
  React.useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <NavBar />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-black text-white py-16">
          <div className="container-custom mx-auto">
            <h1 className="text-4xl font-serif font-bold text-minute-gold">Essayage Virtuel</h1>
            <p className="text-xl mt-4 max-w-xl text-white">
              Essayez virtuellement nos lunettes avant de les acheter pour trouver le style parfait qui vous convient.
            </p>
          </div>
        </div>
        
        {/* Section d'essayage virtuel */}
        <section className="py-16 bg-black">
          <div className="container-custom mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sélection des lunettes */}
              <div className="lg:col-span-1">
                <Card className="overflow-hidden bg-black border border-minute-gold">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-serif text-minute-gold mb-6">Sélectionnez vos lunettes</h2>
                    
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                      {allProducts.map(product => (
                        <div 
                          key={product.id} 
                          className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                            selectedProduct?.id === product.id 
                              ? 'bg-minute-gold/20 border border-minute-gold' 
                              : 'hover:bg-zinc-900'
                          }`}
                          onClick={() => setSelectedProduct(product)}
                        >
                          <div className="w-16 h-16 rounded-md overflow-hidden">
                            <img 
                              src={product.image} 
                              alt={product.name} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="ml-4">
                            <h3 className="font-medium text-minute-gold">{product.name}</h3>
                            <p className="text-sm text-gray-300">{product.category}</p>
                            <p className="text-sm font-bold text-minute-gold mt-1">{product.price.toFixed(2)} TND</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6">
                      <Button 
                        className="w-full bg-minute-gold text-black hover:bg-minute-gold/80"
                        onClick={() => navigate(`/product/${selectedProduct?.id}`)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Acheter maintenant
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Zone d'essayage */}
              <div className="lg:col-span-2">
                <Card className="bg-black border border-minute-gold">
                  <CardContent className="p-6">
                    <Tabs defaultValue="camera" className="w-full" onValueChange={handleTabChange}>
                      <TabsList className="grid w-full grid-cols-2 bg-zinc-900">
                        <TabsTrigger value="camera" className="data-[state=active]:bg-minute-gold data-[state=active]:text-black">
                          <Camera className="h-4 w-4 mr-2" />
                          Utiliser la caméra
                        </TabsTrigger>
                        <TabsTrigger value="samples" className="data-[state=active]:bg-minute-gold data-[state=active]:text-black">
                          Photos d'exemple
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="camera" className="mt-4">
                        <div className="flex flex-col items-center">
                          {!isCameraActive ? (
                            <div className="bg-zinc-900 p-8 rounded-lg text-center w-full">
                              <Camera className="h-12 w-12 mx-auto text-minute-gold mb-4" />
                              <h3 className="text-lg font-medium text-white mb-4">Activer votre caméra pour essayer des lunettes</h3>
                              <Button 
                                onClick={startCamera}
                                className="bg-minute-gold text-black hover:bg-minute-gold/80"
                              >
                                <Camera className="h-4 w-4 mr-2" />
                                Activer la caméra
                              </Button>
                            </div>
                          ) : (
                            <>
                              <div 
                                className="relative mb-4 w-full max-w-lg h-[400px] bg-zinc-900 rounded-lg overflow-hidden"
                                onMouseDown={handleMouseDown}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseUp}
                              >
                                <video 
                                  ref={videoRef} 
                                  autoPlay 
                                  playsInline
                                  className="absolute inset-0 w-full h-full object-cover"
                                />
                                
                                {capturedImage && (
                                  <img 
                                    src={capturedImage} 
                                    alt="Captured" 
                                    className="absolute inset-0 w-full h-full object-cover"
                                  />
                                )}
                                
                                {/* Affichage des lunettes superposées */}
                                {capturedImage && selectedProduct && (
                                  <div 
                                    className="absolute cursor-move"
                                    style={{
                                      left: `calc(50% + ${glassesPosition.x}px)`,
                                      top: `calc(30% + ${glassesPosition.y}px)`,
                                      transform: `translate(-50%, -50%) scale(${glassesScale / 100})`,
                                      pointerEvents: 'none'
                                    }}
                                  >
                                    <img 
                                      src={selectedProduct.image} 
                                      alt={selectedProduct.name}
                                      className="w-64 h-auto"
                                      style={{ pointerEvents: 'none' }}
                                    />
                                  </div>
                                )}
                                
                                {!capturedImage && (
                                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                                    <Button 
                                      onClick={capturePhoto}
                                      className="bg-minute-gold text-black hover:bg-minute-gold/80"
                                    >
                                      <Camera className="h-4 w-4 mr-2" />
                                      Prendre une photo
                                    </Button>
                                  </div>
                                )}
                              </div>
                              
                              <div className="flex space-x-4 w-full">
                                <Button 
                                  onClick={() => { setCapturedImage(null); }}
                                  variant="outline" 
                                  className="border-minute-gold text-minute-gold hover:bg-minute-gold hover:text-black"
                                  disabled={!capturedImage}
                                >
                                  Reprendre
                                </Button>
                                
                                <Button 
                                  onClick={stopCamera}
                                  variant="outline"
                                  className="border-minute-gold text-minute-gold hover:bg-minute-gold hover:text-black"
                                >
                                  <CameraOff className="h-4 w-4 mr-2" />
                                  Désactiver la caméra
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="samples" className="mt-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {sampleImages.map((image, index) => (
                            <div 
                              key={index} 
                              className="relative cursor-pointer overflow-hidden rounded-lg h-[200px]"
                              onClick={() => useSampleImage(image)}
                            >
                              <img 
                                src={image} 
                                alt={`Sample ${index + 1}`} 
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <Button variant="secondary" size="sm">
                                  <Camera className="h-4 w-4 mr-2" />
                                  Utiliser cette image
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {capturedImage && (
                          <div className="mt-6">
                            <div 
                              className="relative w-full max-w-lg h-[400px] mx-auto bg-zinc-900 rounded-lg overflow-hidden"
                              onMouseDown={handleMouseDown}
                              onMouseMove={handleMouseMove}
                              onMouseUp={handleMouseUp}
                              onMouseLeave={handleMouseUp}
                            >
                              <img 
                                src={capturedImage} 
                                alt="Selected" 
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                              
                              {selectedProduct && (
                                <div 
                                  className="absolute cursor-move"
                                  style={{
                                    left: `calc(50% + ${glassesPosition.x}px)`,
                                    top: `calc(30% + ${glassesPosition.y}px)`,
                                    transform: `translate(-50%, -50%) scale(${glassesScale / 100})`,
                                    pointerEvents: 'none'
                                  }}
                                >
                                  <img 
                                    src={selectedProduct.image} 
                                    alt={selectedProduct.name}
                                    className="w-64 h-auto"
                                    style={{ pointerEvents: 'none' }}
                                  />
                                </div>
                              )}
                            </div>
                            
                            <div className="mt-4">
                              <Button 
                                onClick={() => setCapturedImage(null)}
                                variant="outline" 
                                className="w-full border-minute-gold text-minute-gold hover:bg-minute-gold hover:text-black"
                              >
                                Choisir une autre image
                              </Button>
                            </div>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                    
                    {/* Contrôles des lunettes */}
                    {capturedImage && (
                      <div className="mt-6 space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-minute-gold">Taille</span>
                            <span className="text-minute-gold">{glassesScale}%</span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <ZoomOut className="text-minute-gold h-4 w-4" />
                            <Slider
                              value={[glassesScale]}
                              min={50}
                              max={150}
                              step={1}
                              onValueChange={([value]) => setGlassesScale(value)}
                              className="flex-1"
                            />
                            <ZoomIn className="text-minute-gold h-4 w-4" />
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-300">
                          Astuce: Cliquez et faites glisser les lunettes pour les positionner correctement.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default VirtualTryOn;
