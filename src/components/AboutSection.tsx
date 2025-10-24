export default function AboutSection() {
  return (
    <section className="px-6 py-12 lg:px-16 lg:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3687770/pexels-photo-3687770.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Baker working"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#C8E6C9] rounded-full opacity-30 blur-3xl"></div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#5D4E37] leading-tight">
              See Magic Happen, Right Here In Our Bakery
            </h2>
            <p className="text-lg text-[#8B7355] leading-relaxed">
              Step into our bakery and be captivated by the enchanting sight of our talented bakers in action. From the careful mixing of ingredients to the precise artistry of decorating, inviting you to witness the creation of our delectable delights right before your eyes.
            </p>
            <button className="text-[#5D4E37] font-semibold hover:text-[#4A3C2A] transition-colors underline decoration-2 underline-offset-4">
              Read more
            </button>

            <div className="pt-8">
              <div className="relative bg-white rounded-3xl p-8 shadow-xl">
                <div className="absolute top-8 right-8">
                  <img
                    src="https://images.pexels.com/photos/6210747/pexels-photo-6210747.jpeg?auto=compress&cs=tinysrgb&w=200"
                    alt="Decoration"
                    className="w-24 h-24 object-cover rounded-2xl"
                  />
                </div>

                <div className="space-y-4 max-w-md">
                  <h3 className="text-2xl font-bold text-[#5D4E37]">
                    Christmas Savings
                  </h3>
                  <p className="text-[#8B7355]">
                    Holiday Must-Haves: Santa Claus Cravings & Winter Glories
                  </p>
                  <button className="px-6 py-2 bg-[#5D4E37] text-white rounded-full hover:bg-[#4A3C2A] transition-all shadow-lg">
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
