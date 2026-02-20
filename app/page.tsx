export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-gray-900">FOOTWEAR</div>
            <div className="hidden md:flex space-x-8">
              <a href="#products" className="text-gray-700 hover:text-gray-900">Products</a>
              <a href="#features" className="text-gray-700 hover:text-gray-900">Features</a>
              <a href="#testimonials" className="text-gray-700 hover:text-gray-900">Reviews</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900">Contact</a>
            </div>
            <button className="bg-gray-900 text-white px-6 py-2 rounded-md hover:bg-gray-800 transition">
              Shop Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Step Into Style & Comfort
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Discover premium footwear crafted with exceptional quality. Each pair is designed to elevate your style while providing unmatched comfort for every step.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-800 transition">
                  View Collection
                </button>
                <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-900 hover:text-white transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl flex items-center justify-center">
                <div className="text-6xl">👟</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Collection</h2>
            <p className="text-xl text-gray-600">Handpicked styles for every occasion</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Classic Leather", price: "$189", style: "Timeless elegance" },
              { name: "Sport Performance", price: "$159", style: "Maximum comfort" },
              { name: "Urban Casual", price: "$139", style: "Everyday style" },
            ].map((product, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative h-80 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-4 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-7xl transform group-hover:scale-110 transition-transform duration-300">
                    👞
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{product.name}</h3>
                <p className="text-gray-600 mb-2">{product.style}</p>
                <p className="text-2xl font-bold text-gray-900">{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600">Quality and service you can trust</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: "✨", title: "Premium Quality", desc: "Finest materials and expert craftsmanship in every pair" },
              { icon: "🚚", title: "Free Shipping", desc: "Fast and free delivery on all orders over $100" },
              { icon: "🔄", title: "Easy Returns", desc: "30-day hassle-free returns and exchanges" },
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied customers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah M.", review: "Best shoes I've ever owned. The quality is outstanding and they're so comfortable!" },
              { name: "James L.", review: "Excellent service and fast shipping. The shoes exceeded my expectations." },
              { name: "Emily R.", review: "Love the style and comfort. I've already ordered my second pair!" },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-xl">
                <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                <p className="text-gray-700 mb-4 italic">&quot;{testimonial.review}&quot;</p>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Upgrade Your Footwear?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our community and step into comfort and style today.
          </p>
          <button className="bg-white text-gray-900 px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-100 transition">
            Shop Collection
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">FOOTWEAR</h3>
              <p className="text-gray-600">Premium quality shoes for every occasion.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Men&apos;s Shoes</a></li>
                <li><a href="#" className="hover:text-gray-900">Women&apos;s Shoes</a></li>
                <li><a href="#" className="hover:text-gray-900">New Arrivals</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Shipping Info</a></li>
                <li><a href="#" className="hover:text-gray-900">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-600">
                <li>info@footwear.com</li>
                <li>1-800-SHOES</li>
                <li>123 Fashion St, NY</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-600">
            <p>&copy; 2024 Footwear. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
