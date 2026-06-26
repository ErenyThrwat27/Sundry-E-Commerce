import heroImage from '../../assets/images/hero-_XuzJSnq.jpg';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center" style={{ backgroundColor: '#fdf8f0' }}>
      <div className="max-w-8xl mx-auto px-4 mt-20 mb-4">
        <div className="flex flex-row items-center gap-12">
          
          {/* الجزء الأيسر - النصوص */}
          <div className="flex-1 text-start">

            <p className="text-[#707081] text-[12px] mb-4 bg-white px-2 py-1 w-fit rounded-full border border-[#dfd6c9] flex items-center gap-1">
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="14" 
    height="14" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="text-orange-500"
  >
    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path>
    <path d="M20 2v4"></path>
    <path d="M22 4h-4"></path>
    <circle cx="4" cy="20" r="2"></circle>
  </svg>
  New collection · 2026
</p>

            <h1 className="text-6xl font-bold mb-6 text-[#221812] leading-tight" style={{ color: '#221812' }}>
              Everyday essentials,<br />
              <span className="text-[#ee792e]">beautifully curated.</span>
            </h1>
            
            <p className="text-gray-600 mb-8">
              Discover thoughtfully selected products at fair prices.<br />
              From wardrobe staples to tech you'll actually use.
            </p>
            
            <div className="flex gap-4 justify-start">
              <button className="px-6 py-3 rounded-lg text-white" style={{ backgroundColor: '#ee792e' }}>
                Shop all products →
              </button>
              <button className="px-6 py-3 rounded-lg border" style={{ borderColor: '#ee792e', color: '#221812' }}>
                Get in touch
              </button>
            </div>
          </div>

          {/* الجزء الأيمن - الصورة */}
          <div className="flex-1 mr-6">
            <img 
              src={heroImage} 
              alt="Shopping" 
              className="w-full rounded-xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;