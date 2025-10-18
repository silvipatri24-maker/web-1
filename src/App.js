import React from "react";

// 🧩 Componentes principales
import Header from "./componets/Header";
import Footer from "./componets/Footer";

// 📄 Secciones de la página
import HomeSection from "./componets/pages/HomeSection";
import FeatureSection from "./componets/pages/FeatureSection";
import ShopProductSection from "./componets/pages/ShopProductSection";
import LayoutSection from "./componets/pages/LayoutSection";
import InnerPageSection from "./componets/pages/InnerPageSection";
import BlogSection from "./componets/pages/BlogSection";



// 🎠 Estilos del carrusel
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// 💅 Estilos globales
import "./App.css"; // (opcional, para estilos generales si los usas)
import CoreFeatureSection from "./componets/pages/CoreFeatureSection";


export default function App() {
  return (
    <>
      {/* Encabezado del sitio */}
      <Header />

      {/* Contenido principal */}
      <main>
        <HomeSection />
        <LayoutSection />
        <FeatureSection />
        <ShopProductSection />
        <InnerPageSection />
        <BlogSection />
        <CoreFeatureSection/>
    
      </main>

      {/* Pie de página */}
        
        
      <Footer />
    </>
  );
}
