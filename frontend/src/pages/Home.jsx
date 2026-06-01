import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import '../style/swiper.css';
import '../style/category.css';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import axios from 'axios';

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://127.0.0.1:8000';

const SLIDES = [
  {
    eyebrow: 'NOUVEAU ARRIVAGE 2024',
    title: 'Câbles & Gaines',
    accent: 'Industriels Certifiés NF',
    desc: 'La meilleure qualité de matériel électrique au Maroc. Livraison 24h sur Casablanca.',
    cta: 'Explorer le catalogue',
    bg: '#0b2a6b',
  },
  {
    eyebrow: 'PROMO -20%',
    title: 'Tableaux Électriques',
    accent: 'Legrand & Schneider',
    desc: 'Stock disponible — prix direct importateur. Qualité garantie.',
    cta: 'Voir les offres',
    bg: '#0f3d2e',
  },
  {
    eyebrow: 'MEILLEURE VENTE',
    title: 'Luminaires LED',
    accent: 'Basse Consommation',
    desc: "Économisez jusqu'à 70% sur votre facture d'électricité.",
    cta: 'Découvrir',
    bg: '#3d2200',
  },
];

const CAT_ICONS = {
  'Câblage': '⚡',
  'Luminaires': '💡',
  'Tableaux': '🛡️',
  'Prises': '🔌',
};

export default function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('/categorys')
      .then((res) => setCategories(res.data.categories))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      {/* ── Slider ── */}
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {SLIDES.map((slide, i) => (
          <SwiperSlide key={i}>
            <div style={{
              width: '100%',
              height: '450px',
              background: slide.bg,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '0 60px',
              color: 'white',
            }}>
              <p style={{ fontSize: '11px', letterSpacing: '2px', opacity: 0.65, marginBottom: '14px' }}>
                {slide.eyebrow}
              </p>
              <h1 style={{ fontSize: '38px', fontWeight: '500', marginBottom: '6px' }}>
                {slide.title}
              </h1>
              <p style={{ fontSize: '20px', opacity: 0.8, marginBottom: '14px' }}>
                {slide.accent}
              </p>
              <p style={{ fontSize: '14px', opacity: 0.7, maxWidth: '480px', lineHeight: '1.7', marginBottom: '26px' }}>
                {slide.desc}
              </p>
              <button style={{
                padding: '10px 26px',
                border: '1.5px solid rgba(255,255,255,0.55)',
                borderRadius: '6px',
                fontSize: '14px',
                background: 'rgba(255,255,255,0.08)',
                color: 'white',
                cursor: 'pointer',
                width: 'fit-content',
              }}>
                {slide.cta}
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ── Categories ── */}
      <div className="cat-section">
        <h2 className="cat-title">Catégories</h2>
        <div className="cat-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="cat-card">
              <div className="cat-icon">
                {CAT_ICONS[cat.name] || '📦'}
              </div>
              <p className="cat-name">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}