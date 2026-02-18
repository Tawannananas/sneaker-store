import React from 'react';

const products = [
  {
    id: 1,
    name: 'Nike Air Max 270',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop',
    tag: 'New Arrival'
  },
  {
    id: 2,
    name: 'Adidas Yeezy Boost',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop',
    tag: 'Best Seller'
  },
  {
    id: 3,
    name: 'Jordan 1 Retro High',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop',
    tag: 'Limited'
  },
  {
    id: 4,
    name: 'Converse Chuck 70',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&h=600&fit=crop',
    tag: 'Classic'
  },
  {
    id: 5,
    name: 'Nike Dunk Low',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop',
    tag: 'Trending'
  },
  {
    id: 6,
    name: 'Puma RS-X',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop',
    tag: 'Popular'
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-24 bg-sneaker-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Collection</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Handpicked selection of the most sought-after sneakers in the market
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-sneaker-black rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Product image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Tag */}
                <div className="absolute top-4 left-4 bg-sneaker-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {product.tag}
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white text-sneaker-black font-semibold px-6 py-3 rounded-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Quick View
                  </button>
                </div>
              </div>

              {/* Product info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">${product.price}</span>
                  <button className="bg-sneaker-accent text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-sneaker-black transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
