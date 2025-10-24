import { ChevronRight } from 'lucide-react';

const categories = [
  {
    name: 'Specials',
    image: 'https://images.pexels.com/photos/2135677/pexels-photo-2135677.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-[#C8E6C9]'
  },
  {
    name: 'Doughnuts',
    image: 'https://images.pexels.com/photos/2955820/pexels-photo-2955820.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-[#F8BBD0]'
  },
  {
    name: 'Cookies',
    image: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-[#FFF9C4]'
  },
  {
    name: 'Cakes',
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-[#B2EBF2]'
  },
  {
    name: 'Breads',
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-[#FFCCBC]'
  }
];

export default function Categories() {
  return (
    <section className="px-6 py-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-[#5D4E37] mb-8">
          Categories
        </h2>

        <div className="flex items-center gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex-shrink-0 group cursor-pointer"
            >
              <div className={`w-32 h-32 lg:w-40 lg:h-40 rounded-full ${category.color} p-4 mb-3 group-hover:scale-105 transition-transform shadow-lg`}>
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <p className="text-center text-[#5D4E37] font-medium">
                {category.name}
              </p>
            </div>
          ))}

          <button className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-[#5D4E37] flex items-center justify-center hover:bg-[#4A3C2A] transition-colors shadow-lg ml-2">
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
