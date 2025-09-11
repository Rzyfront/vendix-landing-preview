import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Button } from 'react-bootstrap';

import 'swiper/css';

import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const ImageCarousel = () => {
  const slides = [
    {
      image: '/carrusel/1.webp',
      message: 'Transforma tu Negocio Hoy',
      subtitle: 'Con Vendix, tienes el poder de unificar tu inventario, ventas y clientes en una sola plataforma.',
      buttonText: 'Empieza Gratis',
      buttonLink: 'mailto:quicks.dev@gmail.com?subject=Quiero%20empezar%20gratis%20con%20Vendix',
      secondaryButtonText: 'Ver Demo'
    },
    {
      image: '/carrusel/2.webp',
      message: 'Comercio Unificado, Experiencia Inigualable',
      subtitle: 'Ofrece a tus clientes una experiencia de compra fluida y consistente en todos tus canales de venta.',
      buttonText: 'Descubre la Plataforma',
      secondaryButtonText: 'Casos de Éxito'
    },
    {
      image: '/carrusel/3.webp',
      message: 'Tu Marca, Tu Imperio Digital',
      subtitle: 'Personaliza cada aspecto de tu tienda online y crea una marca que tus clientes amarán.',
      buttonText: 'Crea tu Tienda',
      secondaryButtonText: 'Habla con un Experto',
      secondaryButtonLink: 'mailto:quicks.dev@gmail.com?subject=Quiero%20hablar%20con%20un%20experto%20de%20Vendix'
    },
    {
      image: '/carrusel/4.webp',
      message: 'Escala Sin Límites',
      subtitle: 'Nuestra arquitectura robusta está diseñada para crecer contigo, desde tu primera venta hasta millones.',
      buttonText: 'Ver Planes',
      secondaryButtonText: 'Arquitectura'
    },
    {
      image: '/carrusel/5.webp',
      message: 'Inteligencia de Negocio a tu Alcance',
      subtitle: 'Toma decisiones basadas en datos con nuestros reportes y análisis avanzados en tiempo real.',
      buttonText: 'Conoce los Reportes',
      secondaryButtonText: 'Precios'
    },
    {
      image: '/carrusel/6.webp',
      message: 'Únete a la Revolución del E-commerce',
      subtitle: 'Miles de emprendedores ya están construyendo el futuro del comercio con Vendix. ¿Estás listo?',
      buttonText: 'Regístrate Ahora',
      buttonLink: 'mailto:quicks.dev@gmail.com?subject=Quiero%20registrarme%20en%20Vendix',
      secondaryButtonText: 'Comunidad'
    },
    {
      image: '/carrusel/7.webp',
      message: 'Innovación Constante',
      subtitle: 'Nos mantenemos a la vanguardia de la tecnología para que siempre tengas las mejores herramientas.',
      buttonText: 'Novedades',
      secondaryButtonText: 'Roadmap'
    },
  ];

  return (
    <Swiper
      style={{ height: 'calc(100vh - 56px)' }}
      modules={[Autoplay, Pagination]}
      spaceBetween={50}
      slidesPerView={1}
      pagination={{ clickable: true }}
      loop={true}
      autoplay={{
        delay: 4500,
        disableOnInteraction: false,
      }}
      effect="fade"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <img src={slide.image} alt={`Slide ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="carousel-caption">
            <h2 className="carousel-message">{slide.message}</h2>
            <p className="carousel-subtitle">{slide.subtitle}</p>
            <div className="mt-4">
              {slide.buttonLink ? (
                <a href={slide.buttonLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">{slide.buttonText}</a>
              ) : (
                <Button variant="primary" size="lg">{slide.buttonText}</Button>
              )}
              {slide.secondaryButtonLink ? (
                <a href={slide.secondaryButtonLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-lg ms-3">{slide.secondaryButtonText}</a>
              ) : (
                <Button variant="outline-light" size="lg" className="ms-3">{slide.secondaryButtonText}</Button>
              )}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ImageCarousel;
