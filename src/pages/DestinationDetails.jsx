
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Sparkles,
  Compass,
  Camera,
  Mountain,
  Waves,
  Landmark,
  Leaf,
  Heart,
  Sun,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getDestinationBySlug } from "../data/destinations";

const IMG = "/images";

const destinationContent = {
  kashmir: {
    subtitle: "Paradise in the heart of the Himalayas",
    intro: "Discover peaceful lakes, beautiful valleys, snow-covered mountains and charming hill towns. Kashmir is a journey through extraordinary landscapes, warm hospitality and distinctive local artistry.",
    highlights: [
      ["Dal Lake", "Peaceful shikara rides, floating gardens and traditional houseboats.", Waves],
      ["Gulmarg", "Alpine meadows, mountain scenery and memorable gondola experiences.", Mountain],
      ["Pahalgam", "Riverside landscapes, green valleys and peaceful mountain surroundings.", Leaf],
      ["Srinagar", "Beautiful gardens, traditional markets and historic architecture.", Landmark],
    ],
    gallery: [`${IMG}/Kashmir.webp`],
    experiences: ["Stay on a traditional houseboat", "Explore the Himalayan valleys", "Discover Kashmiri handicrafts", "Enjoy a traditional cup of Kahwa"],
    specialties: ["Houseboat stays", "Shikara rides", "Kashmiri handicrafts", "Kahwa tea", "Mountain scenery", "Snow experiences"],
    foodDescription: "Discover Kashmiri culinary traditions, from aromatic Kahwa and traditional breads to rich regional dishes.",
    cultureDescription: "Explore distinctive handicrafts, intricate papier-mâché art, handwoven textiles and traditional hospitality.",
  },
  kerala: {
    subtitle: "God's Own Country",
    intro: "From peaceful backwaters and lush tea plantations to tropical beaches and beautiful hill stations, Kerala brings together nature, relaxation and cultural discovery.",
    highlights: [
      ["Alleppey", "Cruise through peaceful backwaters aboard a traditional houseboat.", Waves],
      ["Munnar", "Discover rolling tea plantations, misty hills and beautiful mountain views.", Mountain],
      ["Kovalam", "Relax along scenic beaches and enjoy the coastal atmosphere.", Sun],
      ["Thekkady", "Explore forest landscapes and nature experiences in the Western Ghats.", Leaf],
    ],
    gallery: [`${IMG}/Kerala-1.webp`, `${IMG}/Kerala-2.webp`],
    foodImage: `${IMG}/Kerala-food.webp`,
    experiences: ["Stay overnight on a backwater houseboat", "Walk through tea plantations", "Discover Kerala's cultural performances", "Enjoy a traditional Kerala meal"],
    specialties: ["Houseboat holidays", "Tea plantations", "Ayurveda and wellness", "Backwater cruises", "Traditional cuisine", "Wildlife"],
    foodDescription: "Enjoy Kerala cuisine featuring coconut, spices, seafood, appam and regional specialities.",
    cultureDescription: "Discover Kathakali, traditional architecture, festive celebrations and the state's rich performing arts.",
  },
  rajasthan: {
    subtitle: "A royal journey through India's heritage",
    intro: "Step into a world of grand forts, royal palaces, colourful markets and desert landscapes. Rajasthan brings together history, architecture, craftsmanship and traditional hospitality.",
    highlights: [
      ["Jaipur", "Explore the Pink City's magnificent palaces, historic forts and vibrant markets.", Landmark],
      ["Udaipur", "Discover romantic lakeside views and elegant heritage palaces.", Waves],
      ["Jaisalmer", "Experience golden desert scenery and sandstone architecture.", Sun],
      ["Jodhpur", "Explore impressive forts and the characterful blue old city.", Camera],
    ],
    gallery: [`${IMG}/Rajasthan.webp`, `${IMG}/Udaipur.webp`],
    foodImage: `${IMG}/Rajasthan-food.webp`,
    cultureImage: `${IMG}/Rajasthan-tradition.webp`,
    experiences: ["Explore magnificent royal palaces", "Experience a desert camp", "Discover traditional handicraft markets", "Enjoy lakeside views in Udaipur"],
    specialties: ["Royal palace stays", "Heritage forts", "Desert safaris", "Folk performances", "Colourful bazaars", "Regional cuisine"],
    foodDescription: "Discover Rajasthani flavours including dal baati churma, gatte ki sabzi and regional sweets.",
    cultureDescription: "Experience folk music, traditional dance, colourful textiles, jewellery and centuries-old architecture.",
  },
  goa: {
    subtitle: "Sunshine, beaches and coastal charm",
    intro: "Goa blends relaxed beaches, Portuguese-influenced heritage, lively coastal experiences and beautiful natural surroundings. Find your own pace between quiet escapes and vibrant seaside life.",
    highlights: [
      ["Baga & Calangute", "Explore popular beaches, coastal cafés and lively seaside experiences.", Waves],
      ["South Goa", "Discover quieter beaches and peaceful coastal surroundings.", Sun],
      ["Old Goa", "Explore historic churches and Portuguese-era architecture.", Landmark],
      ["Dudhsagar", "Discover a spectacular waterfall surrounded by lush scenery.", Leaf],
    ],
    gallery: [`${IMG}/Goa-1.webp`, `${IMG}/Goa-2.webp`, `${IMG}/Goa-beach.webp`],
    foodImage: `${IMG}/Goa-food.webp`,
    cultureImage: `${IMG}/Goa-tradition.webp`,
    experiences: ["Relax on beautiful sandy beaches", "Discover Goa's historic churches", "Enjoy coastal water adventures", "Explore local markets and cafés"],
    specialties: ["Beachside stays", "Water sports", "Portuguese heritage", "Coastal dining", "Sunset experiences", "Local seafood"],
    foodDescription: "Goan cuisine is known for fresh seafood, coconut-based preparations, distinctive spices and Portuguese-influenced dishes.",
    cultureDescription: "Discover a blend of coastal traditions, music, colourful festivals and Portuguese-influenced architecture.",
  },
  "himachal-pradesh": {
    subtitle: "Find your escape in the Himalayas",
    intro: "Himachal Pradesh welcomes travellers with breathtaking mountain views, pine forests, charming villages and beautiful valleys. It is ideal for scenic road trips, mountain adventures and peaceful nature escapes.",
    highlights: [
      ["Manali", "Enjoy mountain scenery, riverside surroundings and adventure activities.", Mountain],
      ["Shimla", "Explore colonial-era architecture, scenic viewpoints and charming streets.", Landmark],
      ["Spiti Valley", "Discover dramatic mountain landscapes, monasteries and remote villages.", Compass],
      ["Dharamshala", "Experience peaceful mountain surroundings and Tibetan cultural influences.", Leaf],
    ],
    gallery: [`${IMG}/Himalaya.webp`, `${IMG}/Himachal-1.webp`, `${IMG}/Himachal-2.webp`],
    foodImage: `${IMG}/Himachal-food.webp`,
    experiences: ["Explore beautiful mountain villages", "Enjoy scenic Himalayan drives", "Discover local monasteries", "Experience trekking and outdoor adventures"],
    specialties: ["Mountain retreats", "Snow experiences", "Scenic road trips", "Trekking", "Village stays", "Himalayan landscapes"],
    foodDescription: "Explore Himachali cuisine, including traditional mountain dishes, local breads and regional delicacies.",
    cultureDescription: "Discover traditional architecture, local festivals, handicrafts and the cultural heritage of mountain communities.",
  },
  andaman: {
    subtitle: "A tropical escape surrounded by turquoise waters",
    intro: "The Andaman Islands offer clear blue waters, white sandy beaches, coral reefs and lush island landscapes. Discover a slower pace of life with opportunities for marine adventures and peaceful beach holidays.",
    highlights: [
      ["Havelock Island", "Discover beautiful beaches, tropical scenery and island experiences.", Waves],
      ["Radhanagar Beach", "Relax on one of the islands' celebrated stretches of coastline.", Sun],
      ["Neil Island", "Explore quiet beaches, natural rock formations and laid-back surroundings.", Leaf],
      ["Port Blair", "Discover island history, local markets and heritage attractions.", Landmark],
    ],
    gallery: [`${IMG}/Andaman-1.webp`, `${IMG}/Andaman-2.webp`, `${IMG}/Andaman-adventure.webp`],
    foodImage: `${IMG}/Andaman-food.webp`,
    cultureImage: `${IMG}/Andaman-tradition.webp`,
    experiences: ["Discover colourful underwater marine life", "Enjoy snorkelling and diving", "Explore tropical beaches", "Experience island-hopping excursions"],
    specialties: ["Scuba diving", "Snorkelling", "Island hopping", "Coral reefs", "Beach escapes", "Marine adventures"],
    foodDescription: "Enjoy fresh seafood, coconut-based dishes and coastal flavours influenced by island life.",
    cultureDescription: "Discover the islands' diverse communities, maritime history and distinctive island traditions.",
  },
  maldives: {
    subtitle: "Your private paradise in the Indian Ocean",
    intro: "The Maldives is known for turquoise lagoons, white sandy beaches, overwater villas and beautiful coral reefs. It is a wonderful choice for romantic escapes, luxury stays and peaceful tropical holidays.",
    highlights: [
      ["Overwater Villas", "Wake up to beautiful ocean views in a private island retreat.", Waves],
      ["Coral Reefs", "Discover vibrant underwater environments through snorkelling and diving.", Compass],
      ["Island Resorts", "Experience relaxation surrounded by tropical island scenery.", Heart],
      ["Sunset Cruises", "Enjoy peaceful ocean views and memorable sunset moments.", Sun],
    ],
    gallery: [`${IMG}/Maldives.webp`, `${IMG}/Maldives-1.webp`],
    experiences: ["Stay in beautiful overwater villas", "Discover colourful coral reefs", "Enjoy romantic sunset cruises", "Relax with oceanfront dining"],
    specialties: ["Overwater villas", "Luxury island resorts", "Snorkelling", "Scuba diving", "Romantic escapes", "Private beaches"],
    foodDescription: "Discover island cuisine featuring fresh seafood, coconut, tuna and South Asian influences.",
    cultureDescription: "Explore island heritage shaped by maritime traditions, local craftsmanship and Indian Ocean influences.",
  },
  bali: {
    subtitle: "Island beauty, culture and unforgettable experiences",
    intro: "Bali brings together tropical beaches, beautiful temples, lush rice terraces and vibrant local traditions. From peaceful wellness retreats to adventurous island experiences, Bali is a destination full of variety.",
    highlights: [
      ["Ubud", "Explore lush landscapes, rice terraces, art markets and peaceful retreats.", Leaf],
      ["Uluwatu", "Discover dramatic coastal cliffs, ocean views and beautiful sunsets.", Waves],
      ["Seminyak", "Enjoy stylish stays, beach clubs, cafés and vibrant coastal life.", Sun],
      ["Tanah Lot", "Discover a beautiful coastal temple surrounded by ocean scenery.", Landmark],
    ],
    gallery: [`${IMG}/Bali-1.webp`, `${IMG}/Bali-2.webp`],
    foodImage: `${IMG}/Bali-food.webp`,
    cultureImage: `${IMG}/Bali-tradition.webp`,
    experiences: ["Explore beautiful Balinese temples", "Discover Ubud's green landscapes", "Enjoy coastal sunset experiences", "Relax with wellness retreats"],
    specialties: ["Tropical villas", "Temple visits", "Rice terraces", "Wellness retreats", "Beach experiences", "Balinese traditions"],
    foodDescription: "Explore Balinese cuisine with dishes such as nasi goreng, satay and traditional local specialities.",
    cultureDescription: "Discover Balinese temple traditions, ceremonial art, dance, crafts and distinctive architecture.",
  },
  switzerland: {
    subtitle: "Discover the magic of the Swiss Alps",
    intro: "Switzerland offers picture-perfect alpine villages, sparkling lakes, mountain railways and breathtaking landscapes. It is a wonderful choice for scenic journeys, romantic holidays and memorable mountain experiences.",
    highlights: [
      ["Interlaken", "Enjoy dramatic mountain scenery and alpine experiences.", Mountain],
      ["Lucerne", "Explore a charming lakeside city with historic bridges and mountain views.", Waves],
      ["Zermatt", "Discover alpine surroundings and spectacular Matterhorn views.", Mountain],
      ["Jungfraujoch", "Experience high-altitude mountain scenery and remarkable alpine views.", Compass],
    ],
    gallery: [`${IMG}/Swiss-1.webp`, `${IMG}/Swiss-2.webp`],
    foodImage: `${IMG}/Swiss-food.webp`,
    cultureImage: `${IMG}/Swiss-tradition.webp`,
    experiences: ["Enjoy spectacular Swiss train journeys", "Explore charming alpine villages", "Discover mountain viewpoints", "Enjoy lakeside stays and scenic cruises"],
    specialties: ["Alpine train journeys", "Mountain excursions", "Scenic lakes", "Snow experiences", "Charming villages", "Swiss chocolate"],
    foodDescription: "Discover Swiss favourites such as cheese fondue, raclette, rösti and traditional chocolates.",
    cultureDescription: "Explore regional traditions, historic towns, craftsmanship and the heritage of alpine communities.",
  },
  dubai: {
    subtitle: "Where modern luxury meets desert adventure",
    intro: "Dubai is a destination of striking skylines, world-class attractions, luxury shopping, beautiful resorts and unforgettable desert landscapes. Experience a city where contemporary life meets traditional Emirati culture.",
    highlights: [
      ["Burj Khalifa", "Discover iconic city views from one of the world's most recognisable skyscrapers.", Landmark],
      ["Palm Jumeirah", "Explore a remarkable island destination with luxury resorts and beaches.", Waves],
      ["Dubai Desert", "Experience desert landscapes, traditional camps and safari activities.", Compass],
      ["Dubai Marina", "Enjoy waterfront dining, impressive architecture and evening views.", Sun],
    ],
    gallery: [`${IMG}/Dubai.webp`, `${IMG}/Dubai-1.webp`],
    foodImage: `${IMG}/Dubai-food.webp`,
    cultureImage: `${IMG}/Dubai-tradition.webp`,
    experiences: ["Discover Dubai's impressive skyline", "Enjoy a desert safari", "Explore traditional souks", "Relax at luxury beachfront resorts"],
    specialties: ["Luxury hotels", "Desert safaris", "Skyline experiences", "Shopping", "Waterfront dining", "Cultural attractions"],
    foodDescription: "Discover Emirati specialities alongside Middle Eastern cuisine and international dining experiences.",
    cultureDescription: "Explore traditional Emirati heritage, historic neighbourhoods, souks and cultural attractions.",
  },
  thailand: {
    subtitle: "Tropical islands and vibrant Thai culture",
    intro: "Thailand offers an exciting combination of tropical beaches, lively cities, historic temples, beautiful islands and delicious food. Tailor your journey around adventure, relaxation, culture or a little of everything.",
    highlights: [
      ["Phuket", "Discover beautiful beaches, island excursions and coastal experiences.", Waves],
      ["Krabi", "Explore dramatic limestone cliffs, clear waters and tropical scenery.", Mountain],
      ["Bangkok", "Experience impressive temples, colourful markets and vibrant city life.", Landmark],
      ["Chiang Mai", "Discover mountain surroundings, cultural attractions and traditional markets.", Leaf],
    ],
    gallery: [`${IMG}/Thai-1.webp`, `${IMG}/Thai-2.webp`],
    foodImage: `${IMG}/Thai-food.webp`,
    cultureImage: `${IMG}/Thai-tradition.webp`,
    experiences: ["Explore Thailand's tropical islands", "Discover beautiful Buddhist temples", "Enjoy authentic Thai food", "Experience traditional markets"],
    specialties: ["Island hopping", "Thai temples", "Street food", "Beach resorts", "Traditional markets", "Water activities"],
    foodDescription: "Explore Thai favourites such as pad Thai, tom yum, green curry and vibrant street-food specialities.",
    cultureDescription: "Discover Thai traditions through temples, festivals, traditional arts, crafts and local hospitality.",
  },
  singapore: {
    subtitle: "A city of futuristic wonders and beautiful gardens",
    intro: "Singapore is a dynamic city destination known for its impressive skyline, beautiful gardens, cultural neighbourhoods and exciting attractions. It is an excellent choice for families, couples and urban explorers.",
    highlights: [
      ["Marina Bay", "Explore iconic waterfront views, striking architecture and city attractions.", Landmark],
      ["Gardens by the Bay", "Discover remarkable garden landscapes and the famous Supertrees.", Leaf],
      ["Sentosa Island", "Enjoy beaches, family attractions and exciting entertainment.", Waves],
      ["Chinatown", "Explore colourful heritage streets, temples and local food experiences.", Compass],
    ],
    gallery: [`${IMG}/Singapore.webp`, `${IMG}/Singapore-1.webp`],
    foodImage: `${IMG}/Singapore-food.webp`,
    experiences: ["Explore Gardens by the Bay", "Enjoy family attractions on Sentosa", "Discover Singapore's cultural districts", "Experience the Marina Bay skyline"],
    specialties: ["Family attractions", "Modern architecture", "Beautiful gardens", "Shopping", "Cultural neighbourhoods", "City exploration"],
    foodDescription: "Discover Singapore's famous food culture, from hawker-centre favourites to multicultural dining.",
    cultureDescription: "Explore Chinese, Malay, Indian and other cultural influences across Singapore's neighbourhoods and traditions.",
  },
  japan: {
    subtitle: "A beautiful meeting of tradition and modern life",
    intro: "Japan offers a fascinating contrast between ancient temples, peaceful gardens, vibrant cities, seasonal scenery and modern technology. From Tokyo's energetic streets to traditional cultural experiences, every journey can reveal something new.",
    highlights: [
      ["Tokyo", "Explore a dynamic city filled with modern attractions, shopping and food experiences.", Landmark],
      ["Kyoto", "Discover traditional streets, historic temples and beautiful Japanese gardens.", Leaf],
      ["Mount Fuji", "Experience the beauty of Japan's iconic mountain and its surrounding scenery.", Mountain],
      ["Osaka", "Enjoy vibrant city attractions, lively neighbourhoods and famous food culture.", Compass],
    ],
    gallery: [`${IMG}/Tokyo.webp`, `${IMG}/Japan-1.webp`, `${IMG}/Japan-2.webp`, `${IMG}/Japan-3.webp`],
    foodImage: `${IMG}/Japan-food.webp`,
    experiences: ["Discover traditional Japanese temples", "Experience the energy of Tokyo", "Enjoy authentic Japanese cuisine", "Explore beautiful seasonal landscapes"],
    specialties: ["Cherry blossom scenery", "Traditional temples", "Japanese cuisine", "Bullet train journeys", "Cultural experiences", "Modern city life"],
    foodDescription: "Discover Japanese cuisine through sushi, ramen, tempura, regional dishes and traditional dining experiences.",
    cultureDescription: "Explore Japanese traditions through tea ceremonies, temples, gardens, crafts and seasonal festivals.",
  },
  italy: {
    subtitle: "Art, romance and timeless Italian beauty",
    intro: "Italy is a journey through historic cities, romantic canals, beautiful coastlines, remarkable architecture and celebrated cuisine. From cultural landmarks to relaxed countryside escapes, experience la dolce vita.",
    highlights: [
      ["Rome", "Explore ancient landmarks, historic streets and extraordinary architecture.", Landmark],
      ["Venice", "Discover romantic canals, beautiful bridges and waterfront scenery.", Waves],
      ["Florence", "Experience Renaissance art, historic architecture and beautiful streets.", Camera],
      ["Amalfi Coast", "Enjoy dramatic coastal views, colourful villages and Mediterranean charm.", Sun],
    ],
    gallery: [`${IMG}/Italy-1.webp`, `${IMG}/Italy-2.webp`],
    foodImage: `${IMG}/Italy-food.webp`,
    cultureImage: `${IMG}/Italy-tradition.webp`,
    experiences: ["Explore Italy's historic landmarks", "Enjoy a Venetian canal experience", "Discover Italian cuisine", "Experience Mediterranean coastlines"],
    specialties: ["Historic architecture", "Art and museums", "Romantic experiences", "Italian cuisine", "Coastal escapes", "Countryside stays"],
    foodDescription: "Enjoy Italian favourites including pasta, pizza, regional cheeses, gelato and traditional regional cooking.",
    cultureDescription: "Discover Italy's art, architecture, design, historic cities and rich regional traditions.",
  },
};

const DestinationDetails = () => {
  const { slug } = useParams();
  const destination = getDestinationBySlug(slug);
  const details = destinationContent[slug];
  const reduceMotion = useReducedMotion();
  const [activeImage, setActiveImage] = useState(0);

  if (!destination) {
    return (
      <section className="wn-not-found">
        <Compass size={36} />
        <h1>Let's find another destination.</h1>
        <Link to="/destinations">
          Explore destinations <ArrowRight size={16} />
        </Link>
        <style>{`
          .wn-not-found{min-height:55vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:15px;background:#F7F5F0;color:#0B1F33;text-align:center;padding:30px}
          .wn-not-found h1{font:36px "Playfair Display",Georgia,serif}
          .wn-not-found a{display:flex;align-items:center;gap:8px;color:#98743A;text-decoration:none;font-size:13px}
        `}</style>
      </section>
    );
  }

  const title = destination.name;
  const heroImage =
    destination.coverImage || destination.cover || destination.image;
  const gallery = details?.gallery || (heroImage ? [heroImage] : []);
  const foodImage = details?.foodImage || destination.food;
  const cultureImage = details?.cultureImage || destination.culture;
  const currentImage = gallery[activeImage] || heroImage;

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: reduceMotion ? 0 : 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  };

  const changeImage = (direction) => {
    setActiveImage(
      (current) => (current + direction + gallery.length) % gallery.length
    );
  };

  return (
    <>
      <style>{`
        .wn-destination{
          --navy:#0B1F33;
          --gold:#C9A45C;
          --gold-light:#E5CC91;
          --ivory:#F7F5F0;
          --muted:#707984;
          background:var(--ivory);
          color:#182533;
          overflow:hidden;
        }
        .wn-destination *{box-sizing:border-box}
        .wn-container{width:min(1160px,calc(100% - 48px));margin:auto}

        /* Hero: compact height and better mobile image positioning */
        .wn-hero{
          position:relative;
          display:flex;
          align-items:flex-end;
          height:min(78svh,760px);
          min-height:590px;
          background:var(--navy);
          overflow:hidden;
          isolation:isolate;
        }
        .wn-hero__image{
          position:absolute;
          inset:0;
          z-index:-2;
          width:100%;
          height:100%;
          object-fit:cover;
          object-position:center 55%;
          animation:wnHeroReveal 1.1s ease both;
        }
        .wn-hero:after{
          content:"";
          position:absolute;
          z-index:-1;
          inset:0;
          background:linear-gradient(0deg,rgba(5,18,31,.88) 0%,rgba(5,18,31,.38) 48%,rgba(5,18,31,.08) 100%);
        }
        .wn-hero__content{
          width:min(1160px,calc(100% - 48px));
          margin:0 auto;
          padding:42px 0 48px;
          color:#fff;
        }
        .wn-back{
          display:inline-flex;
          align-items:center;
          gap:9px;
          margin-bottom:30px;
          color:rgba(255,255,255,.9);
          font-size:12px;
          text-decoration:none;
          transition:color .25s;
        }
        .wn-back:hover{color:var(--gold-light)}
        .wn-eyebrow{
          display:flex;
          align-items:center;
          gap:10px;
          color:var(--gold-light);
          font-size:10px;
          font-weight:700;
          letter-spacing:2.3px;
          text-transform:uppercase;
        }
        .wn-eyebrow:before{content:"";width:28px;height:1px;background:var(--gold)}
        .wn-hero h1{
          margin:14px 0 0;
          font:500 clamp(56px,8vw,96px)/1.02 "Playfair Display",Georgia,serif;
          letter-spacing:-2px;
        }
        .wn-hero__subtitle{
          margin:10px 0 0;
          color:var(--gold-light);
          font:italic clamp(18px,2.5vw,25px) "Playfair Display",Georgia,serif;
        }
        .wn-hero__location{
          display:flex;
          align-items:center;
          gap:8px;
          margin-top:15px;
          color:rgba(255,255,255,.84);
          font-size:12px;
        }
        .wn-hero__location svg{color:var(--gold-light)}
        .wn-hero__intro{
          max-width:590px;
          margin:13px 0 0;
          color:rgba(255,255,255,.86);
          font-size:13px;
          line-height:1.75;
        }

        /* Page sections */
        .wn-section{padding:52px 0}
        .wn-section--white{background:#fff}
        .wn-section--dark{background:var(--navy);color:#fff}
        .wn-section--soft{background:#F0EDE5}
        .wn-label{
          display:flex;
          align-items:center;
          gap:10px;
          color:#A7803D;
          font-size:10px;
          font-weight:700;
          letter-spacing:2px;
          text-transform:uppercase;
        }
        .wn-label:before{content:"";width:25px;height:1px;background:var(--gold)}
        .wn-title{
          margin:10px 0 0;
          color:var(--navy);
          font:500 clamp(30px,4vw,43px)/1.18 "Playfair Display",Georgia,serif;
          letter-spacing:-.5px;
        }
        .wn-title em{color:#B18B4B;font-weight:500}
        .wn-copy{
          max-width:690px;
          margin:11px 0 0;
          color:var(--muted);
          font-size:13px;
          line-height:1.8;
        }
        .wn-section--dark .wn-title{color:#fff}
        .wn-section--dark .wn-copy{color:rgba(255,255,255,.7)}

        /* Introduction */
        .wn-intro{
          display:grid;
          grid-template-columns:1.25fr .75fr;
          align-items:center;
          gap:48px;
        }
        .wn-intro__note{
          padding:23px 25px;
          background:#fff;
          border-left:2px solid var(--gold);
        }
        .wn-intro__note svg{color:var(--gold)}
        .wn-intro__note p{
          margin:10px 0 0;
          color:var(--navy);
          font:21px/1.45 "Playfair Display",Georgia,serif;
        }
        .wn-intro__note span{
          display:block;
          margin-top:11px;
          color:#98743A;
          font-size:9px;
          letter-spacing:1.8px;
          text-transform:uppercase;
        }

        /* Highlight cards */
        .wn-highlights{
          display:grid;
          grid-template-columns:repeat(4,minmax(0,1fr));
          gap:13px;
          margin-top:25px;
        }
        .wn-highlight{
          position:relative;
          min-height:172px;
          padding:20px 18px;
          background:#F8F7F3;
          border:1px solid #EDE8DE;
          transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease;
        }
        .wn-highlight:hover{
          transform:translateY(-5px);
          border-color:#D9C49B;
          box-shadow:0 12px 28px rgba(11,31,51,.07);
        }
        .wn-highlight__icon{
          display:flex;
          align-items:center;
          justify-content:center;
          width:37px;
          height:37px;
          margin-bottom:14px;
          background:#EFE7D7;
          color:#98743A;
        }
        .wn-highlight h3{
          margin:0 0 7px;
          color:var(--navy);
          font:500 19px "Playfair Display",Georgia,serif;
        }
        .wn-highlight p{
          margin:0;
          color:var(--muted);
          font-size:11px;
          line-height:1.75;
        }

        /* Gallery */
        .wn-gallery{margin-top:25px}
        .wn-gallery__stage{
          display:grid;
          grid-template-columns:1.45fr .75fr;
          gap:12px;
          min-height:410px;
        }
        .wn-gallery__main{
          position:relative;
          min-width:0;
          min-height:410px;
          overflow:hidden;
          background:#e8e4dc;
        }
        .wn-gallery__main img{
          position:absolute;
          inset:0;
          width:100%;
          height:100%;
          object-fit:cover;
        }
        .wn-gallery__side{
          display:grid;
          grid-template-rows:repeat(2,minmax(0,1fr));
          gap:12px;
          min-width:0;
          min-height:0;
        }
        .wn-gallery__thumb{
          position:relative;
          min-height:0;
          overflow:hidden;
          padding:0;
          border:0;
          background:#e8e4dc;
          cursor:pointer;
        }
        .wn-gallery__thumb img{
          display:block;
          width:100%;
          height:100%;
          object-fit:cover;
          transition:transform .6s ease;
        }
        .wn-gallery__thumb:hover img{transform:scale(1.06)}
        .wn-gallery__thumb.is-active:after{
          content:"";
          position:absolute;
          inset:0;
          border:2px solid var(--gold);
          pointer-events:none;
        }
        .wn-gallery__controls{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:15px;
          margin-top:12px;
        }
        .wn-gallery__counter{
          color:#7B8188;
          font-size:11px;
          letter-spacing:1.5px;
          font-variant-numeric:tabular-nums;
        }
        .wn-gallery__counter strong{color:var(--navy)}
        .wn-gallery__arrows{display:flex;gap:7px}
        .wn-gallery__arrow{
          display:flex;
          align-items:center;
          justify-content:center;
          width:40px;
          height:40px;
          border:1px solid #DCD5C7;
          background:transparent;
          color:var(--navy);
          cursor:pointer;
          transition:background .25s,color .25s,border-color .25s;
        }
        .wn-gallery__arrow:hover{
          background:var(--navy);
          border-color:var(--navy);
          color:#fff;
        }

        /* Food and culture cards */
        .wn-local{
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:18px;
          margin-top:24px;
        }
        .wn-local__card{
          overflow:hidden;
          background:#fff;
          transition:transform .3s ease,box-shadow .3s ease;
        }
        .wn-local__card:hover{
          transform:translateY(-4px);
          box-shadow:0 14px 30px rgba(11,31,51,.08);
        }
        .wn-local__image-wrap{
          height:245px;
          overflow:hidden;
          background:#e8e4dc;
        }
        .wn-local__image{
          width:100%;
          height:100%;
          display:block;
          object-fit:cover;
          transition:transform .7s ease;
        }
        .wn-local__card:hover .wn-local__image{transform:scale(1.045)}
        .wn-local__body{padding:18px 20px 21px}
        .wn-local__eyebrow{
          color:#A7803D;
          font-size:9px;
          font-weight:700;
          letter-spacing:1.8px;
          text-transform:uppercase;
        }
        .wn-local__body h3{
          margin:7px 0;
          color:var(--navy);
          font:500 23px "Playfair Display",Georgia,serif;
        }
        .wn-local__body p{
          margin:0;
          color:var(--muted);
          font-size:11px;
          line-height:1.8;
        }

        /* Experiences */
        .wn-experiences{
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:0 35px;
          margin-top:17px;
        }
        .wn-experience{
          display:flex;
          align-items:flex-start;
          gap:11px;
          padding:13px 0;
          border-bottom:1px solid rgba(255,255,255,.15);
          color:rgba(255,255,255,.86);
          font-size:12px;
          line-height:1.65;
        }
        .wn-experience svg{flex-shrink:0;margin-top:1px;color:var(--gold-light)}

        /* Specialities */
        .wn-specialities{
          display:flex;
          flex-wrap:wrap;
          gap:9px;
          margin-top:20px;
        }
        .wn-speciality{
          display:inline-flex;
          align-items:center;
          gap:8px;
          padding:10px 13px;
          background:#fff;
          border:1px solid #E3DCCF;
          color:#263849;
          font-size:11px;
        }
        .wn-speciality svg{color:#A7803D}

        /* Closing link */
        .wn-ending{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:20px;
          padding:22px 0;
          border-top:1px solid #E3DED3;
        }
        .wn-ending p{margin:0;color:var(--muted);font-size:12px}
        .wn-ending a{
          display:inline-flex;
          align-items:center;
          gap:9px;
          color:var(--navy);
          font-size:12px;
          font-weight:700;
          text-decoration:none;
        }
        .wn-ending a svg{color:#A7803D;transition:transform .25s}
        .wn-ending a:hover svg{transform:translate(3px,-3px)}

        @keyframes wnHeroReveal{
          from{transform:scale(1.045);opacity:.7}
          to{transform:scale(1);opacity:1}
        }

        @media(max-width:900px){
          .wn-highlights{grid-template-columns:repeat(2,minmax(0,1fr))}
          .wn-intro{gap:28px}
          .wn-gallery__stage{min-height:350px}
          .wn-gallery__main{min-height:350px}
        }

        @media(max-width:600px){
          .wn-container{width:calc(100% - 36px)}

          /* Avoid a full viewport hero below the navbar */
          .wn-hero{
            height: min(76svh, 620px);
            min-height:540px;
            max-height:620px;
          }
          .wn-hero__image{object-position:center 62%}
          .wn-hero:after{
            background:linear-gradient(
              0deg,
              rgba(5,18,31,.94) 0%,
              rgba(5,18,31,.58) 43%,
              rgba(5,18,31,.08) 100%
            );
          }
          .wn-hero__content{
            width:calc(100% - 36px);
            padding:24px 0 32px;
          }
          .wn-back{margin-bottom:23px;font-size:11px}
          .wn-eyebrow{font-size:9px;letter-spacing:1.8px}
          .wn-hero h1{
            margin-top:11px;
            font-size:clamp(45px,12vw,62px);
            letter-spacing:-1.4px;
          }
          .wn-hero__subtitle{font-size:19px;line-height:1.3}
          .wn-hero__location{margin-top:12px}
          .wn-hero__intro{
            margin-top:10px;
            font-size:11px;
            line-height:1.65;
          }

          .wn-section{padding:34px 0}
          .wn-title{font-size:30px;line-height:1.17}
          .wn-copy{font-size:11px;line-height:1.75}
          .wn-intro{grid-template-columns:1fr;gap:17px}
          .wn-intro__note{padding:17px 19px}
          .wn-intro__note p{font-size:18px}

          .wn-highlights{
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:9px;
            margin-top:19px;
          }
          .wn-highlight{
            min-height:155px;
            padding:14px 12px;
          }
          .wn-highlight__icon{
            width:33px;
            height:33px;
            margin-bottom:11px;
          }
          .wn-highlight h3{font-size:16px}
          .wn-highlight p{font-size:10px;line-height:1.65}

          .wn-gallery{margin-top:19px}
          .wn-gallery__stage{display:block;min-height:0}
          .wn-gallery__main{
            height:clamp(250px,68vw,370px);
            min-height:0;
          }
          .wn-gallery__side{
            display:flex;
            gap:8px;
            margin-top:8px;
            overflow-x:auto;
            scrollbar-width:none;
          }
          .wn-gallery__side::-webkit-scrollbar{display:none}
          .wn-gallery__thumb{flex:0 0 68px;height:58px}
          .wn-gallery__controls{margin-top:10px}
          .wn-gallery__arrow{width:37px;height:37px}

          .wn-local{grid-template-columns:1fr;gap:12px;margin-top:19px}
          .wn-local__image-wrap{height:195px}
          .wn-local__body{padding:15px 16px 17px}
          .wn-local__body h3{font-size:21px}

          .wn-experiences{grid-template-columns:1fr;gap:0;margin-top:12px}
          .wn-experience{padding:11px 0;font-size:11px}
          .wn-specialities{gap:7px;margin-top:16px}
          .wn-speciality{padding:8px 10px;font-size:10px}
          .wn-ending{
            align-items:flex-start;
            flex-direction:column;
            gap:10px;
            padding:17px 0;
          }
        }

        @media(max-width:380px){
          .wn-hero{min-height:520px;height:74svh}
          .wn-hero__content{padding-bottom:26px}
          .wn-hero__intro{font-size:10px}
          .wn-highlight{min-height:162px}
          .wn-highlight h3{font-size:15px}
        }

        @media(prefers-reduced-motion:reduce){
          .wn-destination *,
          .wn-destination *:before,
          .wn-destination *:after{
            animation:none!important;
            transition:none!important;
            scroll-behavior:auto!important;
          }
        }
      `}</style>

      <main className="wn-destination">
        <section className="wn-hero">
          {heroImage && (
            <img
              className="wn-hero__image"
              src={heroImage}
              alt={`${title} landscape`}
              fetchPriority="high"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}

          <motion.div
            className="wn-hero__content"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            <Link to="/destinations" className="wn-back">
              <ArrowLeft size={15} /> All destinations
            </Link>

            <div className="wn-eyebrow">Discover somewhere beautiful</div>
            <h1>{title}</h1>

            {details?.subtitle && (
              <p className="wn-hero__subtitle">{details.subtitle}</p>
            )}

            <div className="wn-hero__location">
              <MapPin size={15} />
              {destination.country}
            </div>

            <p className="wn-hero__intro">
              {details?.intro || destination.description}
            </p>
          </motion.div>
        </section>

        <section className="wn-section">
          <motion.div className="wn-container wn-intro" {...reveal}>
            <div>
              <div className="wn-label">The destination</div>
              <h2 className="wn-title">
                Discover the beauty of <em>{title}.</em>
              </h2>
              <p className="wn-copy">
                {details?.intro || destination.description}
              </p>
            </div>

            <div className="wn-intro__note">
              <Sparkles size={21} />
              <p>
                Some places are remembered for their beauty. Others for how
                they make you feel.
              </p>
              <span>WanderNest Travels</span>
            </div>
          </motion.div>
        </section>

        {!!details?.highlights?.length && (
          <section className="wn-section wn-section--white">
            <div className="wn-container">
              <motion.div {...reveal}>
                <div className="wn-label">Places to explore</div>
                <h2 className="wn-title">
                  Beautiful places. <em>Memorable moments.</em>
                </h2>
                <p className="wn-copy">
                  Explore the places that make this destination special.
                </p>
              </motion.div>

              <div className="wn-highlights">
                {details.highlights.map(([name, description, Icon], index) => (
                  <motion.article
                    className="wn-highlight"
                    key={name}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.45,
                      delay: reduceMotion ? 0 : index * 0.07,
                    }}
                  >
                    <div className="wn-highlight__icon">
                      <Icon size={18} />
                    </div>
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        )}

        {!!gallery.length && (
          <section className="wn-section">
            <div className="wn-container">
              <motion.div {...reveal}>
                <div className="wn-label">A closer look</div>
                <h2 className="wn-title">
                  Moments worth <em>remembering.</em>
                </h2>
                <p className="wn-copy">
                  Take a look at the landscapes, details and experiences
                  waiting to be discovered.
                </p>
              </motion.div>

              <motion.div className="wn-gallery" {...reveal}>
                <div className="wn-gallery__stage">
                  <div className="wn-gallery__main">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImage}
                        src={currentImage}
                        alt={`${title} travel scenery`}
                        initial={
                          reduceMotion ? false : { opacity: 0, scale: 1.025 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          reduceMotion ? {} : { opacity: 0, scale: 0.99 }
                        }
                        transition={{ duration: reduceMotion ? 0 : 0.4 }}
                      />
                    </AnimatePresence>
                  </div>

                  {gallery.length > 1 && (
                    <div className="wn-gallery__side">
                      {gallery.map((src, index) => (
                        <button
                          type="button"
                          key={src}
                          className={`wn-gallery__thumb ${
                            activeImage === index ? "is-active" : ""
                          }`}
                          onClick={() => setActiveImage(index)}
                          aria-label={`View photograph ${index + 1}`}
                          aria-pressed={activeImage === index}
                        >
                          <img src={src} alt="" loading="lazy" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div className="wn-gallery__controls">
                    <div className="wn-gallery__counter">
                      <strong>
                        {String(activeImage + 1).padStart(2, "0")}
                      </strong>
                      {" / "}
                      {String(gallery.length).padStart(2, "0")}
                    </div>

                    <div className="wn-gallery__arrows">
                      <button
                        type="button"
                        className="wn-gallery__arrow"
                        onClick={() => changeImage(-1)}
                        aria-label="Previous photograph"
                      >
                        <ChevronLeft size={19} />
                      </button>
                      <button
                        type="button"
                        className="wn-gallery__arrow"
                        onClick={() => changeImage(1)}
                        aria-label="Next photograph"
                      >
                        <ChevronRight size={19} />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </section>
        )}

        {(foodImage || cultureImage) && (
          <section className="wn-section wn-section--white">
            <div className="wn-container">
              <motion.div {...reveal}>
                <div className="wn-label">Beyond the scenery</div>
                <h2 className="wn-title">
                  Discover its <em>local character.</em>
                </h2>
                <p className="wn-copy">
                  Get to know a destination through its flavours, traditions
                  and heritage.
                </p>
              </motion.div>

              <div className="wn-local">
                {foodImage && (
                  <motion.article className="wn-local__card" {...reveal}>
                    <div className="wn-local__image-wrap">
                      <img
                        className="wn-local__image"
                        src={foodImage}
                        alt={`${title} local cuisine`}
                        loading="lazy"
                      />
                    </div>
                    <div className="wn-local__body">
                      <div className="wn-local__eyebrow">Local flavours</div>
                      <h3>Food & Cuisine</h3>
                      <p>{details?.foodDescription}</p>
                    </div>
                  </motion.article>
                )}

                {cultureImage && (
                  <motion.article className="wn-local__card" {...reveal}>
                    <div className="wn-local__image-wrap">
                      <img
                        className="wn-local__image"
                        src={cultureImage}
                        alt={`${title} local culture`}
                        loading="lazy"
                      />
                    </div>
                    <div className="wn-local__body">
                      <div className="wn-local__eyebrow">
                        Heritage & traditions
                      </div>
                      <h3>Culture & Traditions</h3>
                      <p>{details?.cultureDescription}</p>
                    </div>
                  </motion.article>
                )}
              </div>
            </div>
          </section>
        )}

        {!!details?.experiences?.length && (
          <section className="wn-section wn-section--dark">
            <div className="wn-container">
              <motion.div {...reveal}>
                <div className="wn-label">Make it your journey</div>
                <h2 className="wn-title">
                  Experiences to <em>remember.</em>
                </h2>
                <p className="wn-copy">
                  Discover the little moments that can make your journey
                  extraordinary.
                </p>
              </motion.div>

              <div className="wn-experiences">
                {details.experiences.map((item, index) => (
                  <motion.div
                    className="wn-experience"
                    key={item}
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.4,
                      delay: reduceMotion ? 0 : index * 0.06,
                    }}
                  >
                    <Sparkles size={15} />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {!!details?.specialties?.length && (
          <section className="wn-section wn-section--soft">
            <div className="wn-container">
              <motion.div {...reveal}>
                <div className="wn-label">The little details</div>
                <h2 className="wn-title">
                  What makes it <em>special.</em>
                </h2>
              </motion.div>

              <div className="wn-specialities">
                {details.specialties.map((item) => (
                  <span className="wn-speciality" key={item}>
                    <Sparkles size={13} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="wn-section">
          <div className="wn-container wn-ending">
            <p>Have {title} in mind for your next holiday?</p>
            <Link
              to={`/plan-your-trip?destination=${encodeURIComponent(title)}`}
            >
              Plan your journey <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default DestinationDetails;
