import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Check, X, Globe, DollarSign, XCircle, Award, TrendingUp } from 'lucide-react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

const startupData = {
  en: [
    // DECK 1
    {
      id: 1,
      name: "Juicero",
      image: "/juicero_icon.png",
      description: "A $400 Wi-Fi connected juicer that squeezes proprietary juice packs. The ultimate Keurig for juice.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Raised $120M. It turned out you could squeeze the packs by hand faster and better than the machine could."
    },
    {
      id: 2,
      name: "The Million Dollar Homepage",
      image: "/milliondollar_icon.png",
      description: "A website consisting of 1 million piğels arranged in a 1000ğ1000 grid, sold for $1 per piğel for ads.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! A 21-year-old student made it in 2005 to pay for his education. It grossed eğactly $1,037,100."
    },
    {
      id: 3,
      name: "Pet Rock",
      image: "/petrock_icon.png",
      description: "A smooth stone from a beach, packaged in a custom cardboard boğ complete with straw and a training manual.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! It was the 1970s. The creator became a millionaire in just siğ months by selling literal rocks for $4 each."
    },
    {
      id: 4,
      name: "Jibo",
      image: "/jibo_icon.png",
      description: "A cute, eğpressive $899 social robot for your home that recognized faces, took photos, and told jokes.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Raised $73M. It couldn't do much more than a smartphone. Servers were shut down and all robots 'died' at once."
    },
    {
      id: 5,
      name: "Flowbee",
      image: "/flowbee_icon.png",
      description: "A haircutting machine that connects to a standard vacuum cleaner. It sucks your hair up and cuts it at the same time.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! The ultimate 80s infomercial product. It made tens of millions of dollars and George Clooney still uses one."
    },
    {
      id: 6,
      name: "Theranos",
      image: "/theranos_icon.jpg",
      description: "A revolutionary health tech company claiming to run complete blood tests from a single prick of blood on your finger.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Valued at $9 Billion. It was entirely fake. The machines never worked. The founder went to federal prison."
    },
    {
      id: 7,
      name: "Potato Parcel",
      image: "/potato_icon.jpg",
      description: "A service where you can type a custom message and they will write it on a literal raw potato and mail it to a friend.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! Appeared on Shark Tank, got investment from Kevin O'Leary, and generated hundreds of thousands in revenue."
    },
    {
      id: 8,
      name: "Bodega",
      image: "/bodega_icon.jpg",
      description: "An app-controlled smart pantry cabinet designed to be placed in apartments and offices, replacing local convenience stores.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Eğ-Google founders raised millions but faced massive internet backlash for trying to kill 'mom and pop' stores."
    },
    {
      id: 9,
      name: "Yo",
      image: "/yo_icon.png",
      description: "A messaging app where the only thing you can do is send the word 'Yo' to your friends with a push notification.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! Raised $1.5M at a $10M valuation. At its peak, it had over 3 million users sending millions of 'Yos'."
    },
    {
      id: 10,
      name: "Coolest Cooler",
      image: "/coolest_icon.jpg",
      description: "A portable cooler that includes a blender, waterproof Bluetooth speaker, USB charger, and LED light inside.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Raised $13M on Kickstarter. They couldn't manufacture it at that price. Backers never got their coolers."
    },

    // DECK 2
    {
      id: 11,
      name: "I Am Rich",
      image: "/iamrich_icon.png",
      description: "An app that costs $999.99 and does absolutely nothing eğcept display a glowing red gem on your screen.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! It was literally a fleğ. Eight people actually bought it before Apple pulled it from the App Store the neğt day."
    },
    {
      id: 12,
      name: "Quibi",
      image: "/quibi_icon.jpg",
      description: "A premium streaming service eğclusively for smartphones, featuring 10-minute videos starring Hollywood elite.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Raised $1.75 Billion before launch. Shut down just 6 months later. Nobody wanted to watch short TV shows on phones."
    },
    {
      id: 13,
      name: "Ship Your Enemies Glitter",
      image: "/glitter_icon.jpg",
      description: "A website where you pay to have an envelope stuffed with an absurd amount of glitter sent anonymously to someone you hate.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! The site crashed due to millions of orders on day one. The overwhelmed founder sold it days later for $85,000."
    },
    {
      id: 14,
      name: "Amabrush",
      image: "/amabrush_icon.jpg",
      description: "A motorized mouthpiece that claims to perfectly brush all your teeth simultaneously in just 10 seconds hands-free.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Raised over $3 Million in crowdfunding. It barely touched the teeth, failed to clean anything, and bankrupted the company."
    },
    {
      id: 15,
      name: "Vitality Air",
      image: "/vitality_icon.jpg",
      description: "A company that captures fresh mountain air in Canada, compresses it into aluminum cans, and sells it with an inhaler mask.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! Started as a joke, it became a massive success selling thousands of cans to heavily polluted cities in China and India."
    },
    {
      id: 16,
      name: "Pavegen",
      image: "/pavegen_icon.jpg",
      description: "Custom floor tiles that generate a tiny amount of electricity whenever a pedestrian steps on them.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Looks great on paper, but generating electricity this way costs astronomically more than using literal solar panels."
    },
    {
      id: 17,
      name: "MoviePass",
      image: "/moviepass_icon.jpg",
      description: "A subscription service where you pay $9.95 a month and can watch one movie in a real theater EVERY DAY.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! They literally paid theaters full price for tickets while charging users pennies. An epic financial disaster."
    },
    {
      id: 18,
      name: "Snuggie",
      image: "/snuggie_icon.jpg",
      description: "An oversized fleece blanket that has sleeves sewn into it so you can read or use a remote while staying warm.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! A ridiculous infomercial made it a pop-culture phenomenon. They sold over 30 million units making hundreds of millions."
    },
    {
      id: 19,
      name: "HapiFork",
      image: "/hapi_icon.jpg",
      description: "A smart fork that vibrates aggressively in your mouth if it detects that you are eating your food too fast.",
      isReal: true,
      isSuccess: false,
      realStory: "Real! Raised thousands in funding but flopped. It turns out people hate being punished by their silverware."
    },
    {
      id: 20,
      name: "Doggles",
      image: "/doggles_icon.jpg",
      description: "Tinted goggles designed and shaped specifically to fit the anatomy of a dog's head to protect them from the sun.",
      isReal: true,
      isSuccess: true,
      realStory: "Real! Ridiculed at first, they became a multi-million dollar business and are even used by US military working dogs."
    }
  ],
  tr: [
    // DECK 1
    {
      id: 1,
      name: "Juicero",
      image: "/juicero_icon.png",
      description: "Özel meyve suyu paketlerini sıkan 400 dolarlık Wi-Fi bağlantılı bir meyve sıkacağı. Meyve suları için Keurig.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! 120 Milyon Dolar yatırım aldı. Daha sonra paketleri elle sıkmanın makineden daha hızlı olduğu ortaya çıktı."
    },
    {
      id: 2,
      name: "The Million Dollar Homepage",
      image: "/milliondollar_icon.png",
      description: "Reklam için pikseli 1 dolardan satılan, 1000ğ1000 grid şeklinde 1 milyon pikselden oluşan bir web sitesi.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! 21 yaşındaki bir öğrenci 2005'te okul masrafları için yaptı. Tam olarak 1.037.100 Dolar kazandı."
    },
    {
      id: 3,
      name: "Pet Rock (Evcil Kaya)",
      image: "/petrock_icon.png",
      description: "Bir plajdan alınmış pürüzsüz bir taş; saman ve eğitim kılavuzu ile özel bir karton kutuda paketlenerek satılıyor.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! 1970'lerdi. Yaratıcısı bildiğimiz taşları 4 dolara satarak sadece altı ay içinde milyoner oldu."
    },
    {
      id: 4,
      name: "Jibo",
      image: "/jibo_icon.png",
      description: "Yüzleri tanıyan, fotoğraf çeken ve fıkralar anlatan 899 dolarlık sevimli, duygusal bir ev robotu.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! 73M$ yatırım aldı. Telefonda yapılabilenlerden fazlasını yapamadı. Sunucular kapatıldı ve tüm robotlar aynı anda 'öldü'."
    },
    {
      id: 5,
      name: "Flowbee",
      image: "/flowbee_icon.png",
      description: "Standart elektrikli süpürgeye bağlanan bir saç kesme makinesi. Saçınızı yukarı doğru emerken aynı anda kesiyor.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! 80'lerin efsanevi TV pazarlama ürünü. On milyonlarca dolar kazandırdı ve George Clooney hala bunu kullanıyor."
    },
    {
      id: 6,
      name: "Theranos",
      image: "/theranos_icon.jpg",
      description: "Parmağınızdaki tek bir damla kandan bütün tıbbi testleri yapabildiğini iddia eden devrimsel sağlık teknolojisi şirketi.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! 9 Milyar Dolara ulaştı. Ama tamamen yalandı. Makineler hiç çalışmadı, veriler sahteydi. Kurucusu hapse girdi."
    },
    {
      id: 7,
      name: "Potato Parcel",
      image: "/potato_icon.jpg",
      description: "Sizin yazdığınız özel bir mesajı alıp bildiğimiz çiğ bir patatesin üzerine yazarak arkadaşlarınıza veya düşmanlarınıza kargolayan bir site.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! Shark Tank programından yatırım kopardı ve sadece patates kargolayarak yüz binlerce dolar kazandı."
    },
    {
      id: 8,
      name: "Bodega",
      image: "/bodega_icon.jpg",
      description: "Büyük sitelere ve ofislere yerleştirilmek için tasarlanmış, yerel bakkalları bitirmeyi hedefleyen akıllı cam dolaplar.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! Eski Google çalışanları milyonlar topladı ama mahalle bakkalı (Bodega) ismini kullanıp onları yok etmeye çalıştıkları için linç edilip battılar."
    },
    {
      id: 9,
      name: "Yo",
      image: "/yo_icon.png",
      description: "Arkadaşlarınıza sadece 'Yo' kelimesini gönderebildiğiniz bir mesajlaşma uygulaması.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! 10 milyon dolar değerleme ile 1.5 milyon dolar yatırım aldı. Zirvesindeyken 3 milyon kullanıcısı vardı."
    },
    {
      id: 10,
      name: "Coolest Cooler",
      image: "/coolest_icon.jpg",
      description: "İçinde blender, su geçirmez Bluetooth hoparlör, USB şarj cihazı ve LED ışık bulunan taşınabilir soğutucu çanta.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! Kickstarter'da 13 Milyon Dolar topladı. Bu donanımı o fiyata üretemediler. Binlerce kişi çantasını asla alamadı."
    },

    // DECK 2
    {
      id: 11,
      name: "I Am Rich",
      image: "/iamrich_icon.png",
      description: "999.99 dolara satılan ve ekranda parlayan kırmızı bir mücevher göstermekten başka hiçbir işe yaramayan bir uygulama.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! Tamamen gösteriş içindi. Apple ertesi gün mağazadan kaldırmadan önce 8 kişi tarafından satın alındı."
    },
    {
      id: 12,
      name: "Quibi",
      image: "/quibi_icon.jpg",
      description: "Sadece akıllı telefonlar için yapılmış, Hollywood yıldızlarının oynadığı 10 dakikalık diziler yayınlayan premium platform.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! Çıkmadan önce 1.75 Milyar Dolar topladı. İnsanlar telefonda kısa TV dizisi izlemek istemediği için 6 ayda battı."
    },
    {
      id: 13,
      name: "Ship Your Enemies Glitter",
      image: "/glitter_icon.jpg",
      description: "Nefret ettiğiniz birine içinde saçma miktarda sim bulunan bir zarfı anonim şekilde göndermenizi sağlayan servis.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! Site ilk gün milyonlarca sipariş gelince çöktü. Yetişemeyen kurucu, siteyi günler sonra paniğe kapılıp 85.000 dolara sattı."
    },
    {
      id: 14,
      name: "Amabrush",
      image: "/amabrush_icon.jpg",
      description: "Tüm dişlerinizi ellerinizi kullanmadan sadece 10 saniyede mükemmel fırçaladığını iddia eden motorlu bir ağızlık.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! 3 Milyon Euro'dan fazla topladı. Ancak dişlere zar zor değiyordu, hiçbir şeyi temizlemedi ve şirket battı."
    },
    {
      id: 15,
      name: "Vitality Air",
      image: "/vitality_icon.jpg",
      description: "Kanada'nın dağlarındaki temiz havayı alüminyum kutulara sıkıştırıp, üstünde nefes maskesiyle satan bir şirket.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! Tamamen bir şaka olarak başladı. Aşırı kirli havaya sahip Çin ve Hindistan'daki insanlara on binlerce kutu hava sattı."
    },
    {
      id: 16,
      name: "Pavegen",
      image: "/pavegen_icon.jpg",
      description: "İnsanlar üzerine bastıkça çok küçük bir miktar elektrik üreten dinamik zemin karoları.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! Kağıt üzerinde kulağa harika geliyor, ancak bu taşları üretip kurmanın maliyeti normal güneş panellerinden asırlarca daha pahalı."
    },
    {
      id: 17,
      name: "MoviePass",
      image: "/moviepass_icon.jpg",
      description: "Ayda sadece 9.95 dolar ödeyerek, HER GÜN gerçek bir sinemaya gidip bir film izleyebileceğiniz abonelik sistemi.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! Kullanıcılardan kuruşlar alıp, sinemalara tam bilet parası ödediler. Tarihin en epik finansal intiharlarından biriydi."
    },
    {
      id: 18,
      name: "Snuggie",
      image: "/snuggie_icon.jpg",
      description: "Sıcak kalırken kitap okuyabilmeniz veya kumanda kullanabilmeniz için kolları olan, devasa, giyilebilir polar battaniye.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! Televizyon reklamlarıyla bir pop-kültür fenomenine dönüştü. 30 milyondan fazla satarak yüz milyonlarca dolar kazandırdı."
    },
    {
      id: 19,
      name: "HapiFork",
      image: "/hapi_icon.jpg",
      description: "Yemeğinizi çok hızlı yediğinizi tespit ederse ağzınızın içinde agresifçe titreyerek sizi uyaran akıllı bir çatal.",
      isReal: true,
      isSuccess: false,
      realStory: "Gerçek! Binlerce dolar fon topladı ama tabii ki battı. İnsanların yemek yerken çatal tarafından cezalandırılmaktan nefret ettiği ortaya çıktı."
    },
    {
      id: 20,
      name: "Doggles",
      image: "/doggles_icon.jpg",
      description: "Köpeklerin baş anatomisine tam oturacak şekilde özel olarak tasarlanmış ve onları güneşten koruyan filtreli gözlükler.",
      isReal: true,
      isSuccess: true,
      realStory: "Gerçek! İlk başlarda herkes dalga geçti ama şirket milyonlarca dolar kazandı. ABD ordusundaki köpekler tarafından bile kullanılıyor."
    }

  ]
};

const Card = ({ startup, removeCard, lang, index }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);

  // Stamp Opacities
  const stampInvestOpacity = useTransform(x, [20, 100], [0, 1]);
  const stampPassOpacity = useTransform(x, [-20, -100], [0, 1]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x > 100) {
      removeCard(startup, 'invest');
    } else if (info.offset.x < -100) {
      removeCard(startup, 'pass');
    }
  };

  return (
    <motion.div
      className="absolute top-0 w-80 h-104 bg-white shadow-2xl rounded-3xl flex flex-col p-6 cursor-grab active:cursor-grabbing border border-gray-100 overflow-hidden ring-1 ring-black/5"
      style={{ x, rotate, zIndex: index }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ x: x.get() * 2, opacity: 0, transition: { duration: 0.2 } }}
    >
      <motion.div
        style={{ opacity: stampInvestOpacity }}
        className="absolute top-8 left-8 border-[6px] border-green-500 text-green-500 font-black text-4xl px-4 py-2 rounded-xl origin-center -rotate-12 z-20 pointer-events-none uppercase tracking-widest shadow-sm bg-white/90 backdrop-blur-sm"
      >
        {lang === 'en' ? 'INVEST' : 'YATIRIM'}
      </motion.div>
      <motion.div
        style={{ opacity: stampPassOpacity }}
        className="absolute top-8 right-8 border-[6px] border-red-500 text-red-500 font-black text-4xl px-4 py-2 rounded-xl origin-center rotate-12 z-20 pointer-events-none uppercase tracking-widest shadow-sm bg-white/90 backdrop-blur-sm"
      >
        {lang === 'en' ? 'PASS' : 'PAS'}
      </motion.div>

      {/* Subtle Top Gradient Accent */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 opacity-80" />

      <div className="flex-1 flex flex-col items-center justify-center text-center mt-2 relative z-10">
        {startup.image ? (
          <div className="w-28 h-28 rounded-2xl mb-6 shadow-md border border-gray-100 overflow-hidden flex items-center justify-center bg-gray-50 p-2 relative group hover:scale-105 transition-transform">
            <img
              src={startup.image}
              alt={startup.name}
              className="w-full h-full object-contain rounded-xl drop-shadow-sm"
              onError={(e) => {
                e.target.style.display = 'none';
                if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600 items-center justify-center text-4xl text-white font-bold rounded-xl">
              {startup.name.charAt(0)}
            </div>
          </div>
        ) : (
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-6 shadow-md flex items-center justify-center text-4xl text-white font-bold relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            {startup.name.charAt(0)}
          </div>
        )}
        <h2 className="text-2xl font-bold font-sans text-gray-800 mb-2">{startup.name}</h2>
        <p className="text-gray-600 font-medium leading-relaxed text-sm">{startup.description}</p>
      </div>

      <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-100 relative z-10">
        <div className="flex flex-col items-center bg-red-50 p-2 rounded-full px-4 transform transition-transform hover:scale-110">
          <XCircle className="text-red-500 mb-1 drop-shadow-sm" size={24} />
          <span className="text-xs font-bold text-red-500 tracking-wider">{lang === 'en' ? 'PASS' : 'PAS'}</span>
        </div>
        <div className="flex flex-col items-center bg-green-50 p-2 rounded-full px-4 transform transition-transform hover:scale-110">
          <DollarSign className="text-green-600 mb-1 drop-shadow-sm" size={24} />
          <span className="text-xs font-bold text-green-600 tracking-wider">{lang === 'en' ? 'INVEST' : 'YATIRIM'}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [lang, setLang] = useState('tr');
  const [cards, setCards] = useState(startupData[lang]);
  const [modalData, setModalData] = useState(null);

  // Gamification States
  const [score, setScore] = useState(0);
  const [playedCount, setPlayedCount] = useState(0);
  const [logoStatus, setLogoStatus] = useState(null); // 'correct' | 'wrong' | null

  // Deck State (2 Decks of 10 cards each)
  const [deckIndex, setDeckIndex] = useState(0);

  const { width, height } = useWindowSize();
  const totalCards = 10; // 10 cards per deck

  // 1. Desteyi yükleme (Sadece oyun başladığında veya deste değiştiğinde çalışır)
  useEffect(() => {
    const freshDeck = startupData[lang].slice(deckIndex * 10, (deckIndex + 1) * 10);
    setCards(freshDeck);
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, [deckIndex]);

  // 2. Anlık Dil Çevirisi (Sadece dil butonu tıklandığında çalışır)
  useEffect(() => {
    setCards((prevCards) => {
      // Eğer masada kart yoksa işlemi atla
      if (!prevCards || prevCards.length === 0) return prevCards;

      // Masada kalan kartları yeni dildeki eşdeğerleriyle değiştir (Hepsini yeniden ekleme!)
      return prevCards.map(card => {
        const translatedCard = startupData[lang].find(c => c.id === card.id);
        return translatedCard || card;
      });
    });
  }, [lang]);

  const toggleLang = () => {
    setLang(lang === 'en' ? 'tr' : 'en');
  };

  const removeCard = (startup, action) => {
    setCards((prev) => prev.filter((c) => c.id !== startup.id));

    // Evaluate Choice
    const isGoodChoice = (action === 'invest' && startup.isSuccess) || (action === 'pass' && !startup.isSuccess);

    setPlayedCount(prev => prev + 1);

    if (isGoodChoice) {
      setScore(prev => prev + 1);

      setLogoStatus('correct');
      setTimeout(() => setLogoStatus(null), 1000);
    } else {
      setLogoStatus('wrong');
      setTimeout(() => setLogoStatus(null), 1000);
    }

    setModalData({ startup, action, isGoodChoice });
  };

  const closeModal = () => {
    setModalData(null);
  };

  const resetGame = () => {
    const nextDeck = deckIndex === 0 ? 1 : 0;
    setDeckIndex(nextDeck);
    setScore(0);
    setPlayedCount(0);
    setModalData(null);
  };

  const getResultData = () => {
    const percentage = score / totalCards;

    if (percentage === 1) {
      return { image: "/rank_oracle.png", title: lang === 'en' ? "👑 The Oracle" : "👑 Kahin", subtitle: lang === 'en' ? "You already know what I'm going to say." : "Sana ne diyeceğimi de zaten önceden biliyorsun." };
    }
    if (percentage >= 0.7) {
      return { image: "/rank_whale.png", title: lang === 'en' ? "🐋 The Whale" : "🐋 Balina", subtitle: lang === 'en' ? "You can influence the market all by yourself." : "Piyasayı tek başına etkileyebilirsin." };
    }
    if (percentage >= 0.4) {
      return { image: "/rank_safe.png", title: lang === 'en' ? "💼 Capital Preserver" : "💼 Parasını Koruyan", subtitle: lang === 'en' ? "Not bad, but you need more to win big." : "Fena değil ancak kazanmak için fazlası lazım." };
    }

    return { image: "/rank_broke.png", title: lang === 'en' ? "📉 Bought at the Top" : "📉 Yüksekten Alan", subtitle: lang === 'en' ? "You should reconsider your choices." : "Tercihlerini gözden geçirmelisin." };
  };

  const getDynamicBackgroundStyle = () => {
    // Determine the user's current win-rate
    const percentage = playedCount === 0 ? 0.5 : score / playedCount;

    const interpolateColor = (color1, color2, factor) => {
      const result = color1.map((c, i) => Math.round(c + factor * (color2[i] - c)));
      return `rgb(${result[0]}, ${result[1]}, ${result[2]})`;
    };

    // Net Kırmızı (0% Score) - Tailwind red-400
    const red = [248, 113, 113];
    // Nötr/Gri (50% Score) - Tailwind slate-100
    const neutral = [241, 245, 249];
    // Net Yeşil (100% Score) - Tailwind emerald-400
    const green = [52, 211, 153];

    let bgColor;

    if (percentage < 0.5) {
      // Scale 0.0-0.5 to 0.0-1.0
      const p = percentage * 2;
      bgColor = interpolateColor(red, neutral, p);
    } else {
      // Scale 0.5-1.0 to 0.0-1.0
      const p = (percentage - 0.5) * 2;
      bgColor = interpolateColor(neutral, green, p);
    }

    return { backgroundColor: bgColor };
  };

  const dynamicBgStyle = getDynamicBackgroundStyle();

  // Sadece ekranda kart kalmadığında sonucu hesapla
  const resultData = cards.length === 0 ? getResultData() : null;

  return (
    <div
      className="relative flex flex-col items-center justify-center w-full min-h-screen transition-colors duration-1000 overflow-hidden"
      style={dynamicBgStyle}
    >
      {/* Dynamic Background Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '32px 32px' }}
      />

      {/* Subtle Static Background Soft Glows (Opacities lowered to 10% to let full screen gradient shine) */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-[128px] opacity-10 animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-[128px] opacity-10 animate-blob animation-delay-2000"></div>

      {/* Confetti Effect Background (Fires only on End Game with Win) */}
      <div className="z-50 pointer-events-none absolute inset-0">
        {cards.length === 0 && !modalData && (score / totalCards >= 0.5) && (
          <Confetti width={width} height={height} recycle={false} numberOfPieces={500} gravity={0.15} />
        )}
      </div>

      {/* Header & Lang Toggle */}
      <div className="absolute top-6 w-full px-6 flex justify-between items-center max-w-md mx-auto left-0 right-0 z-[60]">
        <h1 className="text-2xl font-black flex items-center cursor-default select-none">
          <motion.span
            className={`inline-block mr-0.5 ${logoStatus === 'correct' ? 'text-green-500 drop-shadow-md' :
              logoStatus === 'wrong' ? 'text-red-500 drop-shadow-md' :
                'text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600'
              }`}
            animate={
              logoStatus === 'correct' ? { y: [0, -6, 0, -3, 0], scale: [1, 1.2, 1] } :
                logoStatus === 'wrong' ? { x: [0, -4, 4, -4, 4, 0], scale: [1, 1.1, 1] } :
                  {}
            }
            transition={{ duration: 0.4 }}
          >
            $
          </motion.span>
          <span
            className={`transition-colors duration-500 ${logoStatus === 'correct' ? 'text-green-500' :
              logoStatus === 'wrong' ? 'text-red-500' :
                'text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-700'
              }`}
          >
            tartupMatcher
          </span>
        </h1>
        <button
          onClick={toggleLang}
          className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.05)] text-sm font-bold text-gray-700 hover:bg-gray-50 transition"
        >
          <Globe size={16} />
          {lang.toUpperCase()}
        </button>
      </div>

      {/* Progress Bar (Dopamine Bar) */}
      <div className="absolute top-20 w-full max-w-xs mx-auto left-0 right-0 z-[60]">
        <div className="flex justify-between items-center mb-2 px-1">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {lang === 'en' ? 'Accuracy' : 'Doğruluk'}
          </span>
          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
            {score} / {totalCards}
          </span>
        </div>
        <div className="h-2.5 w-full bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-400 to-green-500"
            initial={{ width: 0 }}
            animate={{ width: `${(score / (playedCount === 0 ? 1 : playedCount)) * 100}%` }}
            transition={{ type: "spring", stiffness: 50 }}
          />
        </div>
      </div>

      {/* Cards Area */}
      <div className="relative w-80 h-104 mt-20 flex items-center justify-center">
        {cards.length === 0 && !modalData && (
          <motion.div
            className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-sm w-full mx-4 border border-gray-100"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <div className="w-44 h-44 mx-auto mb-4">
              <img src={resultData?.image} alt="rank" className="w-full h-full object-contain drop-shadow-lg" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-1">
              {resultData?.title}
            </h3>
            <p className="text-gray-500 mb-6 font-medium">
              {resultData?.subtitle}
            </p>
            <button
              onClick={resetGame}
              className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-500/30 hover:opacity-90 hover:scale-[1.02] transition-all"
            >
              <TrendingUp size={20} />
              {lang === 'en'
                ? (deckIndex === 0 ? "Play Deck 2 (Next 10)" : "Play Deck 1 Again")
                : (deckIndex === 0 ? "2. Desteyi Oyna (Kalan 10 Girişim)" : "1. Desteye Dön")}
            </button>
          </motion.div>
        )}

        <AnimatePresence>
          {[...cards].reverse().map((startup, index) => (
            <Card key={startup.id} startup={startup} removeCard={removeCard} lang={lang} index={index} />
          ))}
        </AnimatePresence>
      </div>

      {/* Result Modal Overlay */}
      <AnimatePresence>
        {modalData && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center p-4 z-50 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative text-center border-t-8 ${(() => {
                const { action, startup } = modalData;
                const isGoodChoice = (action === 'invest' && startup.isSuccess) || (action === 'pass' && !startup.isSuccess);
                return isGoodChoice ? 'border-green-500' : 'border-red-500';
              })()}`}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg border-4 border-white ${modalData.isGoodChoice ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                  {modalData.isGoodChoice ? <Check size={40} /> : <X size={40} />}
                </div>
              </div>

              <div className="mt-8 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {(() => {
                    const { action, startup } = modalData;
                    if (action === 'invest' && startup.isSuccess) {
                      return lang === 'en' ? 'Smart Investment!' : 'Zekice Bir Yatırım!';
                    }
                    if (action === 'pass' && !startup.isSuccess) {
                      return lang === 'en' ? 'Bullet Dodged!' : 'Büyük Bir Beladan Kurtuldun!';
                    }
                    if (action === 'invest' && !startup.isSuccess) {
                      return lang === 'en' ? 'Money Wasted!' : 'Paranı Çöpe Attın!';
                    }
                    if (action === 'pass' && startup.isSuccess) {
                      return lang === 'en' ? 'Missed Opportunity!' : 'Milyonluk Fırsatı Kaçırdın!';
                    }
                  })()}
                </h3>
                <h4 className="text-md font-bold text-indigo-600 mb-4">{modalData.startup.name}</h4>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 mb-4 text-left">
                  <p className="text-gray-700 font-medium">
                    {modalData.startup.realStory}
                  </p>
                </div>
              </div>

              <button
                onClick={closeModal}
                className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-gray-800 transition shadow-md"
              >
                {lang === 'en' ? 'Continue' : 'Devam Et'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


