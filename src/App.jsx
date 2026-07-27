import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center, useFBX, useGLTF } from '@react-three/drei';

// Import de tes styles originaux
import './App.css'; 

// ==========================================
// 1. BASE DE DONNÉES DES PLATS (Les slides)
// ==========================================
const DISHES = [
  {
    id: "roast_pork",
    titleJP: "なんちゃってローストポーク",
    titleFR: <>Rôti de Porc,<br/>ou pas.</>,
    chef: "👨‍🍳 Sôma Yukihira",
    episode: "🎬 S1E01",
    description: "Le plat qui a sauvé le restaurant Yukihira ! Des pommes de terre fondantes et des champignons enveloppés dans du bacon épais pour imiter un véritable rôti.",
    timePrep: "20 min",
    timeCook: "45 min",
    ingredients: [
      "6 pommes de terre blanches",
      "3 champignons Eringi",
      "1 gros oignon blanc",
      "1 brin de romarin",
      "2 cuillères à soupe de beurre",
      "2 paquets de bacon épais",
      "250 ml de vin rouge (Pinot noir)",
      "60 ml de saké doux",
      "1 cuillère à soupe de mirin",
      "30 ml de sauce soja",
      "1 brin de persil",
      "1 cuillère de sel"
    ],
    // Le chemin pointe désormais vers /assets/
    modelUrl: "/assets/Roast_Pork.fbx"
  },
  {
    id: "oeuf_benedicte",
    titleJP: "女王のエッグベネディクト",
    titleFR: <>Œufs Bénédicte<br/>de la Reine</>,
    chef: "👑 Erina Nakiri",
    episode: "🎬 S1E13",
    description: "Un plat digne du Palais Divin. Surnommé « La Reine du Petit-Déjeuner » , ce plat est un véritable joyau parmi la multitude de recettes à base d'œufs. Cuisiné à la perfection selon une recette classique éprouvée, Erina y a ajouté son ingrédient secret : de la poudre de karasumi pour sublimer le goût de l'œuf. Une seule bouchée suffira à vous rendre irrésistiblement amoureux d'Erina.",
    timePrep: "15 min",
    timeCook: "10 min",
    ingredients: [
      "4 Œufs frais",
      "2 Muffins anglais",
      "4 tranches de bacon épais",
      "1L d'eau",
      "100 cl de vinaigre",
      "4 jaunes d'œufs",
      "50 g de beurre",
      "ciboulette, sel et poivre",
      "2 cuillères à café de sauce worcestershire",
      "2 cuillères à café de jus de citron"
    ],
    // Mis à jour également pour correspondre à ton dossier assets
    modelUrl: "/assets/Eggs_Benedict.fbx"
  },  
  {
    id: "omelette",
    titleJP: "エッグベネディクト",
    titleFR: <>Mini Soufflé Omelette</>,
    chef: "👨‍🍳 Sôma Yukihira",
    episode: "🎬 S1E13",
    description: "En cuisant les œufs comme un soufflé, on obtient un plat moelleux, élastique et aérien. Une fois en bouche, il fond littéralement, comme par magie ! Attention, il faut le servir rapidement avant qu'il ne se ramollisse.",
    timePrep: "10 min",
    timeCook: "6 min",
    ingredients: [
      "2 tomates",
      "1 gousse d'ail",
      "3 cuillères à soupe de vin rouge",
      "2 cuillères à soupe d'huile d'olive",
      "4 œufs",
      "2 cuillères à soupe de beurre",
      "Persil, sel et poivre"
    ],
    // Mis à jour également pour correspondre à ton dossier assets
    modelUrl: "/assets/Omelette.fbx"
  },
  {
    id: "caille",
    titleJP: "鶉の詰め物 リゾットと卵 〜生意気盛り〜",
    titleFR: <>Caille farcie<br></br>~À la manière d'un jeune insolent~</>,
    chef: "👨‍🍳 Sôma Yukihira",
    episode: "🎬 S2E13",
    description: "Une version française d'un plat japonais traditionnel : l'oyakodon ! Habituellement composé de poulet, d'œufs, de riz, d'oignons et de sauce madère, l'oyakodon a été revisité par Sōma qui l'a réinventé à la française. Une caille entière, poêlée puis rôtie au four, était farcie d'un risotto crémeux au poulet et aux oignons frits. Ces derniers avaient été confits pour donner plus de corps au plat. Le risotto aurait normalement coulé, mais ici, enveloppé dans du chou !",
    timePrep: "45 min",
    timeCook: "30 min",
    ingredients: [
      "1 caille entière",
      "Blancs ou cuisses de poulet (pour le risotto)",
      "Bacon de qualité (2 tranches)",
      "Bouillon de volaille",
      "Riz",
      "Beurre",
      "Huile d'olive",
      "Vin blanc sec",
      "Parmesan râpé",
      "Crème fraîche",
      "Sel et Poivre",
      "Œufs",
      "Feuilles de chou vert",
      "Oignons frits confits"
    ],
    // Mis à jour également pour correspondre à ton dossier assets
    modelUrl: "/assets/Caille.fbx"
  },
  {
    id: "lotte",
    titleJP: "あんきもなかを再現",
    titleFR: <>Anki-Monaka</>,
    chef: "👨‍🍳 Sôma Yukihira",
    episode: "🎬 S5E04",
    description: "Ce monaka fourré au foie de lotte vous donnera un véritable coup de fouet ! La légèreté de la galette de monaka , associée à la texture onctueuse et collante du foie de lotte, se marie à merveille avec l'igname de montagne, créant une texture exquise. L'umami du dashi et le sel de la sauce soja s'équilibrent parfaitement, révélant l'acidité et le piquant du mélange shichimi maison . Sōma explique que ce plat est un otoshi , la première entrée servie dans les izakayas japonais , censée ouvrir l'appétit.",
    timePrep: "25 min",
    timeCook: "8 min",
    ingredients: [
      "Gaufrettes de riz",
      "Foie de lotte (ankimo)",
      "Igname de montagne",
      "Dashi",
      "Sauce soja",
      "Shichimi tōgarashi",
      "Piment rouge",
      "Zeste de yuzu ou d'orange séché",
      "Graines de sésame blanches",
      "Graines de sésame noires",
      "Poivre sanshō",
      "Gingembre séché",
      "Nori ou aonori"
    ],
    // Mis à jour également pour correspondre à ton dossier assets
    modelUrl: "/assets/Lotte.fbx"
  },
];

// ==========================================
// 2. COMPOSANTS DE CHARGEMENT 3D
// ==========================================

const FBXModel = ({ url }) => {
  const fbx = useFBX(url);
  return <primitive object={fbx} scale={0.01} />;
};

const GLBModel = ({ url }) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} />;
};

const DishModel = ({ url }) => {
  const isGLB = url.toLowerCase().endsWith('.glb') || url.toLowerCase().endsWith('.gltf');
  return isGLB ? <GLBModel url={url} /> : <FBXModel url={url} />;
};

// ==========================================
// 3. APPLICATION PRINCIPALE
// ==========================================
const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % DISHES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + DISHES.length) % DISHES.length);
  };

  const currentDish = DISHES[currentIndex];

  return (
    <div className="app-wrapper" style={{ width: '100vw', height: '100vh' }}>
      
      {/* Fond de flammes */}
      <div className="fire-background"></div>

      {/* Flèches de navigation */}
      <button className="nav-arrow left-arrow" onClick={prevSlide}>&#10094;</button>
      <button className="nav-arrow right-arrow" onClick={nextSlide}>&#10095;</button>

      <div className="slider-container">
        <main className="shokugeki-grid slide active">
          
          {/* PANNEAU GAUCHE : INFOS */}
          <aside className="panel info-panel">
            <div className="japanese-title">{currentDish.titleJP}</div>
            <h1>{currentDish.titleFR}</h1>
            <div className="badges">
              <span className="badge badge-chef">{currentDish.chef}</span>
              <span className="badge badge-episode">{currentDish.episode}</span>
            </div>
            <p className="description">{currentDish.description}</p>
          </aside>

          {/* CENTRE : SCÈNE 3D */}
          <section className="viewer-section" style={{ width: '100%', height: '100%' }}>
            <Canvas shadows camera={{ position: [0, 1, 5], fov: 35 }}>
              <ambientLight intensity={1.5} />
              <directionalLight position={[10, 10, 5]} intensity={2} castShadow />
              
              <Suspense fallback={null}>
                <Center>
                  <DishModel key={currentDish.modelUrl} url={currentDish.modelUrl} />
                </Center>
              </Suspense>

              <OrbitControls 
                makeDefault 
                autoRotate 
                autoRotateSpeed={2} 
                enablePan={false}
                minDistance={1.5}
                maxDistance={15}
              />
            </Canvas>
          </section>

          {/* PANNEAU DROIT : RECETTE */}
          <aside className="panel recipe-panel">
            <h2>Fiche Recette</h2>
            <div className="recipe-meta">
              <span>⏱ {currentDish.timePrep}</span>
              <span>🔥 {currentDish.timeCook}</span>
            </div>
            <h3>Ingrédients</h3>
            <ul className="ingredients-list">
              {currentDish.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
          </aside>

        </main>
      </div>
    </div>
  );
}

export default App;