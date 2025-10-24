import { Star } from 'lucide-react';

const products = [
  {
    name: 'Choco Cupcake',
    price: '10$ (500gm)',
    image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    name: 'Choco Doughnut',
    price: '4$ (1ps)',
    image: 'https://images.pexels.com/photos/2955820/pexels-photo-2955820.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    name: 'White Bread',
    price: '6$ (500gm)',
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    name: 'Cheese Cake',
    price: '24$ (500gm)',
    image: 'https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    name: 'Chip Cookies',
    price: '2$ (1ps)',
    image: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    name: 'Apple Pie',
    price: '16$ (500gm)',
    image: 'https://images.pexels.com/photos/6210747/pexels-photo-6210747.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    name: 'Gingerbread',
    price: '1$ (2ps)',
    image: 'https://images.pexels.com/photos/1027811/pexels-photo-1027811.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  },
  {
    name: 'Resin Muffins',
    price: '3$ (1ps)',
    image: 'https://images.pexels.com/photos/2067436/pexels-photo-2067436.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5
  }
];

export default function MostLoved() {
  return (
    <section className="px-6 py-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-[#5D4E37] mb-8">
          Most Loved
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-3xl mb-4 shadow-lg group-hover:shadow-2xl transition-all">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-[#5D4E37] text-lg">
                  {product.name}
                </h3>
                <p className="text-[#8B7355]">
                  {product.price}
                </p>
                <div className="flex gap-1">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#FFC107] text-[#FFC107]"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
