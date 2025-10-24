export default function Hero() {
  return (
    <section className="relative px-6 py-12 lg:px-16 lg:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-white rounded-[3rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F5EFE7] via-[#E8DFD0] to-[#D4C4B0]"></div>

          <div className="absolute top-20 right-20 w-96 h-96 bg-[#F0E5D8] rounded-full opacity-50 blur-3xl"></div>
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-white rounded-full opacity-40 blur-3xl"></div>

          <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center p-8 lg:p-16">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-[#5D4E37] leading-tight">
                Freshly Baked Delights, Every Day
              </h1>
              <p className="text-lg text-[#8B7355] leading-relaxed">
                Discover the magic of freshly baked goodness, handcrafted with love and the finest ingredients. Delight in every bite.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-3 bg-[#5D4E37] text-white rounded-full hover:bg-[#4A3C2A] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Shop Now
                </button>
                <button className="px-8 py-3 bg-white/80 text-[#5D4E37] rounded-full hover:bg-white transition-all border-2 border-[#5D4E37]/20">
                  Explore Nearest Store
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Fresh bread basket"
                  className="w-full h-[400px] lg:h-[500px] object-cover rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#5D4E37] rounded-full opacity-10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
