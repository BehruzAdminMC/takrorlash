import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- Tarjimalar ---
const translations = {
  UZB: {
    nav: { menu: 'Menyu', news: 'Yangiliklar', about: 'Biz haqimizda', contact: 'Aloqa' },
    login: 'Kirish',
    heroTag: 'Yangi Ta\u02bbamni His Eting',
    heroTitle1: 'Nafis Taomlarning',
    heroTitle2: 'Kaliti',
    heroDesc: 'Sit tellus lobortis sed senectus vivamus molestie. Condimentum volutpat morbi facilisis quam scelerisque sapien. Et, penatibus aliquam amet tellus',
    exploreMenu: 'Menyuni Ko\u02bbrish',
    scroll: 'PASTGA',
    popularDishes: 'Mashhur Taomlar',
    regularMenu: 'Doimiy Menyu To\u02bblami',
    all: 'Hammasi',
    loading: 'Yuklanmoqda...',
    testimonyTag: 'Fikrlar',
    happyCustomers: 'Mamnun Mijozlar',
    newsTag: 'Yangiliklar',
    newsTitle: 'Taom Yangilanishlari',
    readMore: 'Batafsil',
    viewMore: 'Ko\u02bbproq',
    instagramTag: 'Instagram',
    photoGallery: 'Foto Galereya',
    galleryDesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mus.',
    newsletterTag: 'Yangiliklar Byulleteni',
    newsletterTitle: 'Bizning Yangiliklarga Obuna Bo\u02bbling',
    newsletterDesc: 'Va so\u02bbnggi yangiliklarni hech qachon o\u02bbtkazib yubormang!',
    emailPlaceholder: 'Email manzilingiz',
    subscribe: 'Obuna Bo\u02bblish',
    contactUs: 'Aloqa',
    workingHours: 'Ish Vaqti',
    weekdays: 'Dushanba-Juma:',
    weekend: 'Shanba-Yakshanba:',
    quote: '"O\u02bbzingizni topishning eng yaxshi yo\u02bbli \u2014 boshqalarga xizmat qilishda o\u02bbzingizni yo\u02bbqotishdir."',
    rights: '2022 Pop online, Barcha huquqlar himoyalangan.',
  },
  ENG: {
    nav: { menu: 'Menu', news: 'News', about: 'About Us', contact: 'Contact Us' },
    login: 'Log In',
    heroTag: 'Chase The New Flavour',
    heroTitle1: 'The Key To',
    heroTitle2: 'Fine Dining',
    heroDesc: 'Sit tellus lobortis sed senectus vivamus molestie. Condimentum volutpat morbi facilisis quam scelerisque sapien. Et, penatibus aliquam amet tellus',
    exploreMenu: 'Explore Menu',
    scroll: 'SCROLL',
    popularDishes: 'Popular Dishes',
    regularMenu: 'Our Regular Menu Pack',
    all: 'All',
    loading: 'Loading...',
    testimonyTag: 'Testimony',
    happyCustomers: 'Happy Customers',
    newsTag: 'News',
    newsTitle: 'Ger\u00edcht Updates',
    readMore: 'Read More',
    viewMore: 'View More',
    instagramTag: 'Instagram',
    photoGallery: 'Photo Gallery',
    galleryDesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mus.',
    newsletterTag: 'Newsletter',
    newsletterTitle: 'Subscribe To Our Newsletter',
    newsletterDesc: 'And never miss latest Updates!',
    emailPlaceholder: 'Email Address',
    subscribe: 'Subscribe',
    contactUs: 'Contact Us',
    workingHours: 'Working Hours',
    weekdays: 'Monday-Friday:',
    weekend: 'Saturday-Sunday:',
    quote: '"The best way to find yourself is to lose yourself in the service of others."',
    rights: '2022 Pop online, All Rights reserved.',
  },
};

export default function App() {
  const [activeLang, setActiveLang] = useState('UZB');
  const [isDark, setIsDark] = useState(false); // tun rejimi holati

  // API va Tab holatlari
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [loading, setLoading] = useState(true);

  const t = translations[activeLang];

  // --- Rang tokenlari (kun / tun) ---
  const colors = isDark
    ? {
        primary: '#0f0f10',      // header + hero fon
        primaryCard: '#1b1b1d',  // newsletter karta
        light1: '#161616',       // popular dishes / testimony fon
        light2: '#101010',       // menu / news fon
        cardBg: '#1f1f21',
        border: 'rgba(255,255,255,0.08)',
      }
    : {
        primary: '#a81c24',
        primaryCard: '#ba232c',
        light1: '#f7f7f7',
        light2: '#f2f2f2',
        cardBg: '#ffffff',
        border: 'rgba(0,0,0,0.08)',
      };

  const sectionTextClass = isDark ? 'text-gray-100' : 'text-gray-800';
  const mutedTextClass = isDark ? 'text-gray-400' : 'text-gray-500';
  const accentTextClass = isDark ? 'text-red-400' : 'text-[#a81c24]';
  const accentBorderClass = isDark ? 'border-red-400' : 'border-[#a81c24]';
  const accentBgHoverClass = isDark ? 'hover:bg-red-400 hover:text-black' : 'hover:bg-[#a81c24] hover:text-white';
  const cardBorderClass = isDark ? 'border border-white/5' : '';

  // TheMealDB API'dan ma'lumotlarni olish
  useEffect(() => {
    axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then((res) => {
        setCategories(res.data.categories || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Xatosi:", err);
        setLoading(false);
      });
  }, []);

  // Popular Dishes static data
  const popularDishes = [
    { id: 1, title: "Barbecue Shish kebab Shashlik Skewer", price: "$12.00", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80" },
    { id: 2, title: "Barbecue Shish kebab Shashlik Skewer", price: "$12.00", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80" },
    { id: 3, title: "Barbecue Shish kebab Shashlik Skewer", price: "$12.00", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80" },
    { id: 4, title: "Barbecue Shish kebab Shashlik Skewer", price: "$12.00", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80" }
  ];

  // Testimony static data
  const testimonials = [
    { id: 1, name: "Maria", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor sit iaculis in arcu. Vulputate nulla lobortis mauris eget sit. Nulla scelerisque scelerisq...", date: "06/07/2022", time: "11:15", views: "222" },
    { id: 2, name: "Maria", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor sit iaculis in arcu. Vulputate nulla lobortis mauris eget sit. Nulla scelerisque scelerisq...", date: "06/07/2022", time: "11:15", views: "222" },
    { id: 3, name: "Maria", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor sit iaculis in arcu. Vulputate nulla lobortis mauris eget sit. Nulla scelerisque scelerisq...", date: "06/07/2022", time: "11:15", views: "222" }
  ];

  // News static data
  const newsList = [
    { id: 1, title: "Tips For Prepping And Caring For Your Grill", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mus in.", date: "16 Apr 2021", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "Tips For Prepping And Caring For Your Grill", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mus in.", date: "16 Apr 2021", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Tips For Prepping And Caring For Your Grill", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mus in.", date: "16 Apr 2021", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" }
  ];

  // Instagram Gallery static data
  const galleryImages = [
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80"
  ];

  return (
    <div
      className="min-h-screen text-white relative font-sans overflow-x-hidden transition-colors duration-500"
      style={{ backgroundColor: colors.primary }}
    >
      {/* Header */}
      <header className="container mx-auto px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="border border-white/40 p-1.5 rounded-full">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 21l3.39-1.38C9.28 20.4 10.6 21 12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 16c-1.25 0-2.43-.36-3.44-1l-.24-.15-2.55 1.04 1.04-2.55-.15-.24C6.03 15.09 5.67 13.91 5.67 12.67c0-3.5 2.83-6.33 6.33-6.33s6.33 2.83 6.33 6.33-2.83 6.33-6.33 6.33z"/>
            </svg>
          </div>
          <span className="font-bold tracking-widest text-sm uppercase">Eaturkish</span>
        </div>

        <div className="flex items-center gap-8">
          <nav className="flex items-center gap-6 text-sm font-light opacity-90">
            <a href="#" className="hover:opacity-100 transition-opacity">{t.nav.menu}</a>
            <a href="#" className="hover:opacity-100 transition-opacity">{t.nav.news}</a>
            <a href="#" className="hover:opacity-100 transition-opacity">{t.nav.about}</a>
            <a href="#" className="hover:opacity-100 transition-opacity">{t.nav.contact}</a>
          </nav>

          <div className="flex items-center gap-3 border-l border-white/20 pl-6">
            <div className="flex items-center bg-black/30 rounded-full p-1 text-xs font-semibold select-none">
              <button
                onClick={() => setActiveLang('UZB')}
                className={`px-3 py-1 rounded-full transition-all duration-300 ${activeLang === 'UZB' ? 'bg-white text-[#a81c24] shadow' : 'text-white/70 hover:text-white'}`}
              >
                UZB
              </button>
              <button
                onClick={() => setActiveLang('ENG')}
                className={`px-3 py-1 rounded-full transition-all duration-300 ${activeLang === 'ENG' ? 'bg-white text-[#a81c24] shadow' : 'text-white/70 hover:text-white'}`}
              >
                ENG
              </button>
            </div>

            {/* Kun / Tun rejimi tugmasi */}
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full border border-white/30 text-white/80 hover:text-white bg-black/10 transition-colors"
            >
              {isDark ? (
                <svg className="w-4 h-4 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <button className="border border-white/70 px-5 py-1.5 rounded-full text-sm hover:bg-white hover:text-[#a81c24] transition-all">
              {t.login}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-8 min-h-[calc(100vh-120px)] grid grid-cols-1 lg:grid-cols-2 items-center relative">
        <div className="space-y-6 z-10 max-w-lg">
          <p className="text-sm tracking-wide opacity-90 font-medium">{t.heroTag}</p>
          <h1 className="text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            {t.heroTitle1} <br /> {t.heroTitle2}
          </h1>
          <p className="text-xs opacity-75 leading-relaxed">
            {t.heroDesc}
          </p>
          <div className="pt-4">
            <button className="border border-white/80 px-8 py-2.5 rounded-full text-sm font-medium hover:bg-white hover:text-[#a81c24] transition-all">
              {t.exploreMenu}
            </button>
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="absolute w-[460px] h-[460px] rounded-full border border-white/20 rotate-45 pointer-events-none"></div>
          <div className="w-[420px] h-[420px] rounded-full overflow-hidden border-4 border-white/10 shadow-2xl relative z-10">
            <img
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
              alt="Shashlik Food"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="absolute bottom-6 right-0 flex flex-col items-center gap-2 opacity-80">
          <div className="w-[1px] h-8 bg-white/70"></div>
          <span className="text-[10px] tracking-widest font-light">{t.scroll}</span>
        </div>
      </main>

      {/* Popular Dishes Section */}
      <section className="py-16 px-8 relative transition-colors duration-500" style={{ backgroundColor: colors.light1 }}>
        <div className={`container mx-auto ${sectionTextClass}`}>
          <div className="flex justify-between items-center mb-10">
            <h2 className={`text-3xl font-bold tracking-tight ${accentTextClass}`}>
              {t.popularDishes}
            </h2>
            <div className="flex gap-2">
              <button className={`w-8 h-8 rounded border flex items-center justify-center transition-colors ${isDark ? 'border-white/20 text-gray-400 hover:border-red-400 hover:text-red-400' : 'border-gray-300 text-gray-500 hover:border-[#a81c24] hover:text-[#a81c24]'}`}>&#10094;</button>
              <button className={`w-8 h-8 rounded border flex items-center justify-center transition-colors ${accentBorderClass} ${accentTextClass} ${accentBgHoverClass}`}>&#10095;</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDishes.map((dish) => (
              <div key={dish.id} className={`rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center ${cardBorderClass}`} style={{ backgroundColor: colors.cardBg }}>
                <div className="w-36 h-36 mb-4 flex items-center justify-center rounded-full overflow-hidden bg-gray-50">
                  <img src={dish.image} alt={dish.title} className="w-full h-full object-cover" />
                </div>
                <h3 className={`text-xs font-semibold mb-2 leading-snug max-w-[180px] ${sectionTextClass}`}>{dish.title}</h3>
                <div className="flex gap-1 text-amber-400 text-xs mb-3">
                  <span>\u2605</span><span>\u2605</span><span>\u2605</span><span>\u2605</span><span className="text-gray-300">\u2605</span>
                </div>
                <span className={`text-base font-bold ${accentTextClass}`}>{dish.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Regular Menu Pack Section */}
      <section className="py-20 px-8 transition-colors duration-500" style={{ backgroundColor: colors.light2 }}>
        <div className={`container mx-auto ${sectionTextClass}`}>
          <h2 className={`text-3xl lg:text-4xl font-bold tracking-tight text-center mb-8 ${accentTextClass}`}>
            {t.regularMenu}
          </h2>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveTab('All')}
              className={`px-5 py-2 rounded-full text-xs font-medium border transition-all ${
                activeTab === 'All'
                  ? `${isDark ? 'bg-red-400 text-black border-red-400' : 'bg-[#a81c24] text-white border-[#a81c24]'}`
                  : `${isDark ? 'bg-[#1f1f21] text-gray-300 border-white/20 hover:border-red-400' : 'bg-white text-gray-700 border-gray-300 hover:border-[#a81c24]'}`
              }`}
            >
              {t.all}
            </button>
            {categories.slice(0, 7).map((cat) => (
              <button
                key={cat.idCategory}
                onClick={() => setActiveTab(cat.strCategory)}
                className={`px-5 py-2 rounded-full text-xs font-medium border transition-all ${
                  activeTab === cat.strCategory
                    ? `${isDark ? 'bg-red-400 text-black border-red-400' : 'bg-[#a81c24] text-white border-[#a81c24]'}`
                    : `${isDark ? 'bg-[#1f1f21] text-gray-300 border-white/20 hover:border-red-400' : 'bg-white text-gray-700 border-gray-300 hover:border-[#a81c24]'}`
                }`}
              >
                {cat.strCategory}
              </button>
            ))}
          </div>

          {loading ? (
            <div className={`text-center py-12 font-medium ${accentTextClass}`}>
              {t.loading}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((item) => (
                <div
                  key={item.idCategory}
                  className={`rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center ${cardBorderClass}`}
                  style={{ backgroundColor: colors.cardBg }}
                >
                  <div className="w-36 h-36 mb-4 flex items-center justify-center rounded-full overflow-hidden bg-gray-50">
                    <img
                      src={item.strCategoryThumb}
                      alt={item.strCategory}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className={`text-xs font-semibold mb-2 leading-snug max-w-[180px] ${sectionTextClass}`}>
                    Barbecue Shish kebab Shashlik Skewer
                  </h3>
                  <span className={`text-base font-bold mt-auto ${accentTextClass}`}>
                    $12.00
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimony Section */}
      <section className="py-16 px-8 relative transition-colors duration-500" style={{ backgroundColor: colors.light1 }}>
        <div className={`container mx-auto text-center ${sectionTextClass}`}>
          <p className={`text-xs font-semibold tracking-wider uppercase mb-1 ${mutedTextClass}`}>
            {t.testimonyTag}
          </p>
          <div className={`w-6 h-[1px] mx-auto mb-3 ${isDark ? 'bg-white/30' : 'bg-gray-400'}`}></div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-12">
            {t.happyCustomers}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-left">
            {testimonials.map((item) => (
              <div key={item.id} className={`rounded-2xl p-6 shadow-sm flex flex-col justify-between ${cardBorderClass}`} style={{ backgroundColor: colors.cardBg }}>
                <div>
                  <h3 className="font-bold mb-3">{item.name}</h3>
                  <p className={`text-xs leading-relaxed mb-6 ${mutedTextClass}`}>
                    {item.text}
                  </p>
                </div>
                <div className={`flex items-center gap-4 text-[10px] border-t pt-3 ${mutedTextClass} ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                  <span>\ud83d\udcc5 {item.date}</span>
                  <span>\u23f0 {item.time}</span>
                  <span>\ud83d\udc41 {item.views}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2">
            <button className={`w-8 h-8 rounded border flex items-center justify-center transition-colors ${isDark ? 'border-white/20 text-gray-400 hover:border-red-400 hover:text-red-400' : 'border-gray-300 text-gray-500 hover:border-[#a81c24] hover:text-[#a81c24]'}`}>&#10094;</button>
            <button className={`w-8 h-8 rounded border flex items-center justify-center transition-colors ${accentBorderClass} ${accentTextClass} ${accentBgHoverClass}`}>&#10095;</button>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 px-8 transition-colors duration-500" style={{ backgroundColor: colors.light2 }}>
        <div className={`container mx-auto text-center ${sectionTextClass}`}>
          <p className={`text-xs font-semibold tracking-wider uppercase mb-1 ${mutedTextClass}`}>
            {t.newsTag}
          </p>
          <div className={`w-6 h-[1px] mx-auto mb-3 ${accentBorderClass.replace('border-', 'bg-')}`}></div>
          <h2 className={`text-3xl lg:text-4xl font-bold tracking-tight mb-12 ${accentTextClass}`}>
            {t.newsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left">
            {newsList.map((news) => (
              <div key={news.id} className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col ${cardBorderClass}`} style={{ backgroundColor: colors.cardBg }}>
                <div className="h-52 w-full overflow-hidden">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className={`font-bold text-sm mb-3 leading-snug ${sectionTextClass}`}>
                    {news.title}
                  </h3>
                  <p className={`text-xs leading-relaxed mb-6 flex-grow ${mutedTextClass}`}>
                    {news.desc}
                  </p>
                  <div className="flex justify-between items-center text-xs pt-2">
                    <button className={`font-bold hover:underline ${accentTextClass}`}>
                      {t.readMore}
                    </button>
                    <span className={`text-[10px] ${mutedTextClass}`}>
                      {news.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className={`border px-8 py-2 rounded-full text-xs font-semibold transition-all ${accentBorderClass} ${accentTextClass} ${accentBgHoverClass}`}>
            {t.viewMore}
          </button>
        </div>
      </section>

      {/* --- Video Banner Section --- */}
      <section className="relative h-[450px] w-full overflow-hidden flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant Interior"
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <button className="relative z-10 w-16 h-16 rounded-full border border-white/60 flex items-center justify-center bg-black/20 hover:bg-black/40 hover:scale-110 transition-all">
          <div className="w-0 h-0 border-y-[8px] border-y-transparent border-l-[14px] border-l-white ml-1"></div>
        </button>
      </section>

      {/* --- Instagram Photo Gallery Section --- */}
      <section className="py-20 px-8 transition-colors duration-500" style={{ backgroundColor: colors.light1 }}>
        <div className={`container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-center ${sectionTextClass}`}>
          <div className="space-y-4">
            <p className={`text-xs font-semibold tracking-wider ${mutedTextClass}`}>{t.instagramTag}</p>
            <div className={`w-6 h-[1px] ${accentBorderClass.replace('border-', 'bg-')}`}></div>
            <h2 className="text-3xl font-bold">{t.photoGallery}</h2>
            <p className={`text-xs leading-relaxed max-w-sm ${mutedTextClass}`}>
              {t.galleryDesc}
            </p>
            <button className={`border px-6 py-2 rounded-full text-xs font-semibold transition-all mt-2 ${accentBorderClass} ${accentTextClass} ${accentBgHoverClass}`}>
              {t.viewMore}
            </button>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <div key={index} className="h-64 rounded-2xl overflow-hidden relative group shadow-sm">
                <img src={img} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <span className="text-xl">\ud83d\udcf8</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Footer & Newsletter Section --- */}
      <footer className="pt-24 pb-8 px-8 relative transition-colors duration-500" style={{ backgroundColor: colors.primary }}>
        <div className="container mx-auto relative">

          {/* Floating Newsletter Card */}
          <div
            className="border border-white/10 rounded-3xl p-8 lg:p-12 text-center max-w-3xl mx-auto -mt-40 shadow-2xl relative z-20 mb-16"
            style={{ backgroundColor: colors.primaryCard }}
          >
            <p className="text-xs font-medium tracking-wider opacity-80 uppercase mb-2">{t.newsletterTag}</p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-3">{t.newsletterTitle}</h2>
            <p className="text-xs opacity-75 mb-8">{t.newsletterDesc}</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t.emailPlaceholder}
                className="w-full bg-transparent border border-white/40 rounded-full px-5 py-2.5 text-xs text-white placeholder-white/60 focus:outline-none focus:border-white"
              />
              <button className="w-full sm:w-auto bg-transparent border border-white px-8 py-2.5 rounded-full text-xs font-semibold hover:bg-white hover:text-[#a81c24] transition-all whitespace-nowrap">
                {t.subscribe}
              </button>
            </div>
          </div>

          {/* Footer Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center items-center py-8">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg mb-4">{t.contactUs}</h3>
              <p className="text-xs opacity-75">9 W 53rd St, London, NY 10019, UK</p>
              <p className="text-xs opacity-75">+1 212-344-1230</p>
              <p className="text-xs opacity-75">+1 212-555-1230</p>
            </div>

            <div className="space-y-4 flex flex-col items-center">
              <div className="flex items-center gap-2">
                <div className="border border-white/40 p-1.5 rounded-full">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 21l3.39-1.38C9.28 20.4 10.6 21 12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 16c-1.25 0-2.43-.36-3.44-1l-.24-.15-2.55 1.04 1.04-2.55-.15-.24C6.03 15.09 5.67 13.91 5.67 12.67c0-3.5 2.83-6.33 6.33-6.33s6.33 2.83 6.33 6.33-2.83 6.33-6.33 6.33z"/>
                  </svg>
                </div>
                <span className="font-bold tracking-widest text-lg uppercase">Eaturkish</span>
              </div>
              <p className="text-xs opacity-75 italic max-w-xs">
                {t.quote}
              </p>
              <div className="flex gap-4 text-sm opacity-80 pt-2">
                <a href="#" className="hover:opacity-100">f</a>
                <a href="#" className="hover:opacity-100">t</a>
                <a href="#" className="hover:opacity-100">i</a>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-lg mb-4">{t.workingHours}</h3>
              <p className="text-xs opacity-75">{t.weekdays}</p>
              <p className="text-xs opacity-75 mb-2">08:00 am -12:00 am</p>
              <p className="text-xs opacity-75">{t.weekend}</p>
              <p className="text-xs opacity-75">07:00am -11:00 pm</p>
            </div>
          </div>

          <div className="text-center text-[10px] opacity-60 border-t border-white/10 pt-8 mt-8">
            {t.rights}
          </div>
        </div>
      </footer>
    </div>
  );
}