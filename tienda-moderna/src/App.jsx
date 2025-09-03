
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Phone, Mail, MapPin, Star, Plus, Minus, CreditCard, Truck, Shield } from 'lucide-react';

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Productos de ejemplo con diferentes categorías
  const productos = [
    {
      id: 1,
      nombre: "iPhone 15 Pro",
      precio: 1199,
      categoria: "tecnologia",
      imagen: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
      descripcion: "Último modelo de iPhone con chip A17 Pro",
      rating: 4.9
    },
    {
      id: 2,
      nombre: "MacBook Air M2",
      precio: 1299,
      categoria: "tecnologia",
      imagen: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
      descripcion: "Portátil ultraligero con chip M2",
      rating: 4.8
    },
    {
      id: 3,
      nombre: "Sudadera Nike",
      precio: 89,
      categoria: "ropa",
      imagen: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
      descripcion: "Sudadera deportiva de algodón premium",
      rating: 4.6
    },
    {
      id: 4,
      nombre: "Zapatillas Adidas",
      precio: 120,
      categoria: "ropa",
      imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      descripcion: "Zapatillas running ultraligeras",
      rating: 4.7
    },
    {
      id: 5,
      nombre: "Sofá Moderno",
      precio: 899,
      categoria: "hogar",
      imagen: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
      descripcion: "Sofá de 3 plazas estilo moderno",
      rating: 4.5
    },
    {
      id: 6,
      nombre: "Mesa de Comedor",
      precio: 549,
      categoria: "hogar",
      imagen: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400",
      descripcion: "Mesa de madera maciza para 6 personas",
      rating: 4.4
    },
    {
      id: 7,
      nombre: "Auriculares Sony",
      precio: 349,
      categoria: "tecnologia",
      imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      descripcion: "Auriculares con cancelación de ruido",
      rating: 4.8
    },
    {
      id: 8,
      nombre: "Chaqueta Cuero",
      precio: 199,
      categoria: "ropa",
      imagen: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
      descripcion: "Chaqueta de cuero genuino",
      rating: 4.6
    }
  ];

  const categorias = [
    { id: 'todos', nombre: 'Todos los productos', icono: '🛍️' },
    { id: 'tecnologia', nombre: 'Tecnología', icono: '💻' },
    { id: 'ropa', nombre: 'Ropa y Accesorios', icono: '👕' },
    { id: 'hogar', nombre: 'Hogar y Jardín', icono: '🏠' }
  ];

  const heroSlides = [
    {
      imagen: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      titulo: "Nuevos Productos 2025",
      subtitulo: "Descubre las últimas tendencias"
    },
    {
      imagen: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200",
      titulo: "Tecnología de Vanguardia",
      subtitulo: "Los mejores dispositivos del mercado"
    },
    {
      imagen: "https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?w=1200",
      titulo: "Ofertas Especiales",
      subtitulo: "Hasta 50% de descuento"
    }
  ];

  // Auto-slide del hero
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const productosFiltrados = selectedCategory === 'todos' 
    ? productos 
    : productos.filter(p => p.categoria === selectedCategory);

  const addToCart = (producto) => {
    const existingItem = cart.find(item => item.id === producto.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === producto.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...producto, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const getTotalCart = () => {
    return cart.reduce((total, item) => total + (item.precio * item.quantity), 0);
  };

  const ContactModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 transform animate-scale-in">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Contáctanos
          </h3>
          <button onClick={() => setShowContact(false)} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <Phone className="text-purple-600" size={20} />
            <span className="font-medium">+51 999 888 777</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <Mail className="text-purple-600" size={20} />
            <span className="font-medium">info@tienda.com</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <MapPin className="text-purple-600" size={20} />
            <span className="font-medium">Chincha Alta, Ica, Perú</span>
          </div>
        </div>
        <form className="mt-6 space-y-4">
          <input 
            type="text" 
            placeholder="Tu nombre" 
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <input 
            type="email" 
            placeholder="Tu email" 
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <textarea 
            placeholder="Tu mensaje" 
            rows="4"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          ></textarea>
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
    </div>
  );

  const CheckoutModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">Checkout</h3>
          <button onClick={() => setShowCheckout(false)}>
            <X size={24} />
          </button>
        </div>
        
        <div className="space-y-4 mb-6">
          <h4 className="font-semibold text-lg">Resumen del pedido:</h4>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center py-2 border-b">
              <span className="text-sm">{item.nombre} x{item.quantity}</span>
              <span className="font-semibold">${item.precio * item.quantity}</span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-2 font-bold text-lg">
            <span>Total:</span>
            <span className="text-purple-600">${getTotalCart()}</span>
          </div>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Información de contacto</label>
            <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Dirección de envío</label>
            <input type="text" placeholder="Dirección completa" className="w-full p-3 border rounded-lg mb-2" />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="Ciudad" className="p-3 border rounded-lg" />
              <input type="text" placeholder="Código postal" className="p-3 border rounded-lg" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Información de pago</label>
            <input type="text" placeholder="Número de tarjeta" className="w-full p-3 border rounded-lg mb-2" />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="MM/YY" className="p-3 border rounded-lg" />
              <input type="text" placeholder="CVV" className="p-3 border rounded-lg" />
            </div>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center space-x-2"
            onClick={(e) => {
              e.preventDefault();
              alert('¡Pago procesado exitosamente!');
              setCart([]);
              setShowCheckout(false);
            }}
          >
            <CreditCard size={20} />
            <span>Pagar ${getTotalCart()}</span>
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                TiendaModerna
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-purple-600 transition-colors">Inicio</a>
              <a href="#productos" className="text-gray-700 hover:text-purple-600 transition-colors">Productos</a>
              <a href="#ofertas" className="text-gray-700 hover:text-purple-600 transition-colors">Ofertas</a>
              <a href="#contacto" className="text-gray-700 hover:text-purple-600 transition-colors">Contacto</a>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowCart(!showCart)}
                className="relative p-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transform hover:scale-110 transition-all"
              >
                <ShoppingCart size={20} />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden bg-white border-t px-4 py-2">
            <a href="#inicio" className="block py-2 text-gray-700 hover:text-purple-600">Inicio</a>
            <a href="#productos" className="block py-2 text-gray-700 hover:text-purple-600">Productos</a>
            <a href="#ofertas" className="block py-2 text-gray-700 hover:text-purple-600">Ofertas</a>
            <a href="#contacto" className="block py-2 text-gray-700 hover:text-purple-600">Contacto</a>
          </div>
        )}
      </nav>

      {/* Hero Carousel */}
      <section id="inicio" className="relative h-96 lg:h-[500px] overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroSlides.map((slide, index) => (
            <div key={index} className="w-full flex-shrink-0 relative">
              <img 
                src={slide.imagen} 
                alt={slide.titulo}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h1 className="text-4xl lg:text-6xl font-bold mb-4 animate-fade-in">
                    {slide.titulo}
                  </h1>
                  <p className="text-xl lg:text-2xl mb-8 animate-fade-in-delay">
                    {slide.subtitulo}
                  </p>
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all animate-fade-in-delay-2">
                    Ver Productos
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Dots indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Categorías */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Categorías de Productos
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categorias.map(categoria => (
              <button
                key={categoria.id}
                onClick={() => setSelectedCategory(categoria.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 flex items-center space-x-2 ${
                  selectedCategory === categoria.id 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' 
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-purple-500'
                }`}
              >
                <span className="text-lg">{categoria.icono}</span>
                <span>{categoria.nombre}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Galería de Productos */}
      <section id="productos" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {productosFiltrados.map(producto => (
              <div key={producto.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                <div className="relative">
                  <img 
                    src={producto.imagen} 
                    alt={producto.nombre}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-purple-600 text-white px-2 py-1 rounded-full text-sm font-semibold">
                    {categorias.find(c => c.id === producto.categoria)?.icono}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{producto.nombre}</h3>
                  <p className="text-gray-600 mb-3 text-sm">{producto.descripcion}</p>
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className={i < Math.floor(producto.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({producto.rating})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-purple-600">${producto.precio}</span>
                    <button 
                      onClick={() => addToCart(producto)}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all flex items-center space-x-2"
                    >
                      <ShoppingCart size={16} />
                      <span>Agregar</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Envío Gratis</h3>
              <p className="text-gray-600">En compras mayores a $100</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Compra Segura</h3>
              <p className="text-gray-600">Protección del 100%</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Soporte 24/7</h3>
              <p className="text-gray-600">Atención personalizada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                TiendaModerna
              </h3>
              <p className="text-gray-400 mb-4">
                Tu tienda online de confianza con los mejores productos y precios.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categorías</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Tecnología</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ropa</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Hogar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Deportes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ayuda</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Centro de ayuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Envíos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Términos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4">Suscríbete para recibir ofertas especiales</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Tu email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 text-white border-none focus:ring-2 focus:ring-purple-500"
                />
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-r-lg hover:shadow-lg transition-all">
                  Suscribir
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 TiendaModerna. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Carrito flotante */}
      {showCart && (
        <div className="fixed right-4 top-20 bg-white rounded-2xl shadow-2xl z-40 w-80 max-h-96 overflow-y-auto">
          <div className="p-4 border-b">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-lg">Carrito de Compras</h3>
              <button onClick={() => setShowCart(false)}>
                <X size={20} />
              </button>
            </div>
          </div>
          <div className="p-4">
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-4">Tu carrito está vacío</p>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between py-3 border-b">
                    <div className="flex items-center space-x-3">
                      <img src={item.imagen} alt={item.nombre} className="w-12 h-12 object-cover rounded" />
                      <div>
                        <h4 className="font-medium text-sm">{item.nombre}</h4>
                        <p className="text-purple-600 font-semibold">${item.precio}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="py-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-semibold text-lg">Total:</span>
                    <span className="font-bold text-xl text-purple-600">${getTotalCart()}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setShowCart(false);
                      setShowCheckout(true);
                    }}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                  >
                    Proceder al Pago
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Botón flotante de contacto */}
      <button 
        onClick={() => setShowContact(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all z-30"
      >
        <Phone size={24} />
      </button>

      {/* Modales */}
      {showContact && <ContactModal />}
      {showCheckout && <CheckoutModal />}
    </div>
  );
};

export default App;