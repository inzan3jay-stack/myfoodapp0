import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, X, Home, FileText, Star, User, ChevronRight, LogOut } from 'lucide-react';

// REPLACE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const App = () => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [page, setPage] = useState('home');
  const [customizeItem, setCustomizeItem] = useState(null);
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userData, setUserData] = useState(null);

  const menuItems = [
    { 
      id: 1, 
      name: "Furious Feast", 
      price: 12.99, 
      desc: "3 pc chicken, fries, coleslaw, drink", 
      cat: "Combos",
      options: {
        drink: ['Coke', 'Sprite', 'Fanta', 'Water'],
        sauce: ['BBQ', 'Hot Sauce', 'Garlic Mayo', 'Ranch']
      }
    },
    { 
      id: 2, 
      name: "Wing Combo", 
      price: 10.99, 
      desc: "8 wings, fries, dip, drink", 
      cat: "Combos",
      options: {
        drink: ['Coke', 'Sprite', 'Fanta', 'Water'],
        wingSauce: ['Original', 'Hot', 'BBQ', 'Lemon Pepper']
      }
    },
    { 
      id: 3, 
      name: "Classic Burger", 
      price: 6.49, 
      desc: "Chicken, lettuce, mayo", 
      cat: "Burgers",
      options: {
        extras: ['Cheese (+£0.50)', 'Bacon (+£1)', 'Extra Patty (+£2)']
      }
    },
    { 
      id: 4, 
      name: "Spicy Burger", 
      price: 6.99, 
      desc: "Hot chicken, jalapeños", 
      cat: "Burgers",
      options: {
        spiceLevel: ['Mild', 'Medium', 'Hot', 'Extra Hot']
      }
    },
    { 
      id: 5, 
      name: "Original Wings", 
      price: 7.99, 
      desc: "8 crispy wings", 
      cat: "Wings",
      options: {
        sauce: ['Original', 'Hot', 'BBQ', 'Lemon Pepper', 'Garlic Parmesan']
      }
    },
    { 
      id: 6, 
      name: "Hot Wings", 
      price: 8.49, 
      desc: "8 spicy wings", 
      cat: "Wings",
      options: {
        sauce: ['Hot', 'Extra Hot', 'XXX Hot'],
        dip: ['Ranch', 'Blue Cheese', 'Garlic Mayo']
      }
    }
  ];

  // Simulate Firebase auth (replace with real Firebase)
  const handleAuth = (e) => {
    e.preventDefault();
    if (authMode === 'signin') {
      // Sign in
      const mockUser = { uid: '123', email: email };
      setUser(mockUser);
      setUserData({
        loyaltyPoints: 850,
        addresses: ['123 Main St, London'],
        orderHistory: []
      });
      setShowAuth(false);
    } else {
      // Sign up
      const mockUser = { uid: '123', email: email };
      setUser(mockUser);
      setUserData({
        loyaltyPoints: 0,
        addresses: [],
        orderHistory: []
      });
      setShowAuth(false);
    }
    setEmail('');
    setPassword('');
  };

  const handleSignOut = () => {
    setUser(null);
    setUserData(null);
  };

  const addLoyaltyPoints = (amount) => {
    if (userData) {
      const points = Math.floor(amount * 10); // 10 points per £1
      setUserData({ ...userData, loyaltyPoints: userData.loyaltyPoints + points });
    }
  };

  const openCustomize = (item) => {
    const defaultSelections = {};
    if (item.options) {
      Object.keys(item.options).forEach(key => {
        defaultSelections[key] = item.options[key][0];
      });
    }
    setCustomizeItem({ ...item, selections: defaultSelections });
  };

  const updateSelection = (option, value) => {
    setCustomizeItem({
      ...customizeItem,
      selections: { ...customizeItem.selections, [option]: value }
    });
  };

  const addCustomizedToCart = () => {
    const existing = cart.find(i => 
      i.id === customizeItem.id && 
      JSON.stringify(i.selections) === JSON.stringify(customizeItem.selections)
    );
    
    if (existing) {
      setCart(cart.map(i => 
        i.id === existing.id && JSON.stringify(i.selections) === JSON.stringify(existing.selections)
          ? {...i, qty: i.qty + 1} 
          : i
      ));
    } else {
      setCart([...cart, {...customizeItem, qty: 1}]);
    }
    setCustomizeItem(null);
  };

  const updateQty = (item, delta) => {
    setCart(cart.map(i => 
      i.id === item.id && JSON.stringify(i.selections) === JSON.stringify(item.selections)
        ? {...i, qty: i.qty + delta} 
        : i
    ).filter(i => i.qty > 0));
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    addLoyaltyPoints(total);
    alert(`Order placed! You earned ${Math.floor(total * 10)} points!`);
    setCart([]);
    setShowCart(false);
  };

  const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  const categories = [...new Set(menuItems.map(i => i.cat))];

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      
      {page === 'home' && (
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-sm">
            <div className="bg-gray-900 rounded-3xl p-8">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🔥</div>
                <h1 className="text-3xl font-bold mb-2">FRIED & FURIOUS</h1>
                {user && userData && (
                  <p className="text-yellow-500 font-bold">⭐ {userData.loyaltyPoints} Points</p>
                )}
              </div>
              
              <div className="bg-gray-800 rounded-2xl overflow-hidden mb-6">
                <img 
                  src="https://i.postimg.cc/zvr2RZ2P/promo-offer1.png"
                  alt="Fried and Furious Special Offer" 
                  className="w-full object-cover"
                  style={{ maxHeight: '400px' }}
                />
              </div>

              <button 
                onClick={() => setPage('menu')}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-4 rounded-xl font-semibold text-lg mb-3"
              >
                View Menu
              </button>

              <button 
                onClick={() => setPage('rewards')}
                className="w-full bg-red-900 hover:bg-red-800 text-white py-4 rounded-xl font-semibold text-lg"
              >
                Rewards
              </button>
            </div>
          </div>
        </div>
      )}

      {page === 'menu' && (
        <div className="p-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6 sticky top-0 bg-black py-4 z-10">
              <h1 className="text-2xl font-bold">Menu</h1>
              <button onClick={() => setShowCart(true)} className="relative bg-red-600 px-4 py-2 rounded-lg">
                <ShoppingCart className="w-5 h-5" />
                {count > 0 && (
                  <div className="absolute -top-2 -right-2 bg-white text-black w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    {count}
                  </div>
                )}
              </button>
            </div>

            {categories.map(cat => (
              <div key={cat} className="mb-8">
                <h2 className="text-2xl font-bold mb-4 text-red-500">{cat}</h2>
                {menuItems.filter(item => item.cat === cat).map(item => (
                  <div key={item.id} className="bg-gray-900 rounded-2xl p-4 mb-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl">{item.name}</h3>
                        <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                      </div>
                      <p className="text-red-500 font-bold text-xl">£{item.price.toFixed(2)}</p>
                    </div>
                    {item.options ? (
                      <button 
                        onClick={() => openCustomize(item)} 
                        className="w-full bg-gray-800 hover:bg-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                      >
                        Customize <ChevronRight className="w-5 h-5" />
                      </button>
                    ) : (
                      <button 
                        onClick={() => setCart([...cart, {...item, qty: 1, selections: {}}])} 
                        className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl font-bold"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {page === 'orders' && (
        <div className="p-4">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Your Orders</h1>
            {!user ? (
              <div className="bg-gray-900 rounded-2xl p-8 text-center">
                <p className="text-gray-400 mb-4">Sign in to view your orders</p>
                <button onClick={() => setShowAuth(true)} className="bg-red-600 px-6 py-3 rounded-xl font-bold">
                  Sign In
                </button>
              </div>
            ) : (
              <div className="bg-gray-900 rounded-2xl p-8 text-center">
                <FileText className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <p className="text-gray-400 mb-4">No orders yet</p>
                <button onClick={() => setPage('menu')} className="bg-red-600 px-6 py-3 rounded-xl font-bold">
                  Start Ordering
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {page === 'rewards' && (
        <div className="p-4">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Rewards</h1>
            {!user ? (
              <div className="bg-gray-900 rounded-2xl p-8 text-center">
                <p className="text-gray-400 mb-4">Sign in to earn rewards</p>
                <button onClick={() => setShowAuth(true)} className="bg-red-600 px-6 py-3 rounded-xl font-bold">
                  Sign In
                </button>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl p-8 text-center mb-6">
                  <p className="text-sm mb-2">Your Points</p>
                  <p className="text-6xl font-bold">{userData?.loyaltyPoints || 0}</p>
                  <p className="text-sm mt-2">Earn 10 points per £1 spent</p>
                </div>
                <h2 className="text-xl font-bold mb-4">Available Rewards</h2>
                <div className="bg-gray-900 rounded-2xl p-5 flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-red-600 rounded-full w-14 h-14 flex items-center justify-center text-3xl">🍗</div>
                    <div>
                      <h3 className="font-bold text-lg">Free 3pc Wings</h3>
                      <p className="text-sm text-red-500">500 points</p>
                    </div>
                  </div>
                  <button 
                    disabled={!userData || userData.loyaltyPoints < 500}
                    className={`px-6 py-3 rounded-xl font-bold ${
                      userData && userData.loyaltyPoints >= 500 
                        ? 'bg-red-600 hover:bg-red-700' 
                        : 'bg-gray-700 cursor-not-allowed'
                    }`}
                  >
                    Redeem
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {page === 'profile' && (
        <div className="p-4">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Profile</h1>
            {!user ? (
              <div className="bg-gray-900 rounded-2xl p-8 text-center">
                <div className="w-24 h-24 bg-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="w-12 h-12" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Guest User</h2>
                <p className="text-gray-400 mb-6">Sign in to earn rewards</p>
                <button onClick={() => setShowAuth(true)} className="bg-red-600 px-10 py-4 rounded-xl font-bold text-lg">
                  Sign In
                </button>
              </div>
            ) : (
              <div>
                <div className="bg-gray-900 rounded-2xl p-6 text-center mb-4">
                  <div className="w-24 h-24 bg-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <User className="w-12 h-12" />
                  </div>
                  <h2 className="text-2xl font-bold mb-1">{user.email}</h2>
                  <p className="text-yellow-500 font-bold">⭐ {userData?.loyaltyPoints || 0} Points</p>
                </div>
                <div className="space-y-3">
                  <div className="bg-gray-900 rounded-xl p-5">
                    <h3 className="font-bold mb-2">Delivery Addresses</h3>
                    {userData?.addresses?.length > 0 ? (
                      userData.addresses.map((addr, i) => (
                        <p key={i} className="text-gray-400 text-sm">{addr}</p>
                      ))
                    ) : (
                      <p className="text-gray-400 text-sm">No addresses saved</p>
                    )}
                  </div>
                  <button onClick={handleSignOut} className="w-full bg-gray-900 hover:bg-gray-800 p-5 rounded-xl flex items-center justify-center gap-2">
                    <LogOut className="w-5 h-5" />
                    <span className="font-bold">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800">
        <div className="grid grid-cols-5 max-w-2xl mx-auto">
          <button onClick={() => setPage('home')} className={`flex flex-col items-center py-3 ${page === 'home' ? 'text-red-500' : 'text-gray-400'}`}>
            <Home className="w-6 h-6 mb-1" />
            <span className="text-xs">Home</span>
          </button>
          <button onClick={() => setPage('menu')} className={`flex flex-col items-center py-3 ${page === 'menu' ? 'text-red-500' : 'text-gray-400'}`}>
            <div className="text-2xl mb-1">🍽️</div>
            <span className="text-xs">Menu</span>
          </button>
          <button onClick={() => setPage('orders')} className={`flex flex-col items-center py-3 ${page === 'orders' ? 'text-red-500' : 'text-gray-400'}`}>
            <FileText className="w-6 h-6 mb-1" />
            <span className="text-xs">Orders</span>
          </button>
          <button onClick={() => setPage('rewards')} className={`flex flex-col items-center py-3 ${page === 'rewards' ? 'text-red-500' : 'text-gray-400'}`}>
            <Star className="w-6 h-6 mb-1" />
            <span className="text-xs">Rewards</span>
          </button>
          <button onClick={() => setPage('profile')} className={`flex flex-col items-center py-3 ${page === 'profile' ? 'text-red-500' : 'text-gray-400'}`}>
            <User className="w-6 h-6 mb-1" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>

      {/* AUTH MODAL */}
      {showAuth && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl w-full max-w-md p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{authMode === 'signin' ? 'Sign In' : 'Create Account'}</h2>
              <button onClick={() => setShowAuth(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAuth} className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-800 p-4 rounded-xl"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-800 p-4 rounded-xl"
                required
              />
              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold">
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
            <button
              onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
              className="w-full mt-4 text-gray-400 hover:text-white"
            >
              {authMode === 'signin' ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      )}

      {/* CUSTOMIZE MODAL */}
      {customizeItem && (
        <div className="fixed inset-0 bg-black/90 z-50 overflow-y-auto">
          <div className="min-h-screen p-4 flex items-center justify-center">
            <div className="bg-gray-900 rounded-2xl w-full max-w-md">
              <div className="p-6 border-b border-gray-800">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold">{customizeItem.name}</h2>
                  <button onClick={() => setCustomizeItem(null)}>
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-gray-400 text-sm">{customizeItem.desc}</p>
              </div>

              <div className="p-6 space-y-6">
                {Object.entries(customizeItem.options).map(([optionKey, choices]) => (
                  <div key={optionKey}>
                    <h3 className="font-bold text-lg mb-3 capitalize">{optionKey.replace(/([A-Z])/g, ' $1')}</h3>
                    <div className="space-y-2">
                      {choices.map(choice => (
                        <button
                          key={choice}
                          onClick={() => updateSelection(optionKey, choice)}
                          className={`w-full p-4 rounded-xl text-left transition-colors ${
                            customizeItem.selections[optionKey] === choice
                              ? 'bg-red-600 font-bold'
                              : 'bg-gray-800 hover:bg-gray-700'
                          }`}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 border-t border-gray-800">
                <button
                  onClick={addCustomizedToCart}
                  className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold text-lg"
                >
                  Add to Cart - £{customizeItem.price.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {showCart && (
        <div className="fixed inset-0 bg-black/80 z-50" onClick={() => setShowCart(false)}>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-gray-900" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col h-full">
              <div className="bg-red-600 p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Your Cart</h2>
                <button onClick={() => setShowCart(false)} className="p-2">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-400 mt-12">
                    <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="bg-gray-800 rounded-xl p-4 mb-4">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      {item.selections && Object.keys(item.selections).length > 0 && (
                        <div className="text-sm text-gray-400 mt-1">
                          {Object.entries(item.selections).map(([key, val]) => (
                            <div key={key} className="capitalize">{key.replace(/([A-Z])/g, ' $1')}: {val}</div>
                          ))}
                        </div>
                      )}
                      <p className="text-red-500 font-bold mt-2">£{item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <button onClick={() => updateQty(item, -1)} className="bg-gray-700 p-2 rounded-lg">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold w-8 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item, 1)} className="bg-red-600 p-2 rounded-lg">
                          <Plus className="w-4 h-4" />
                        </button>
                        <span className="ml-auto font-bold">£{(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="border-t border-gray-800 p-6">
                  <div className="flex justify-between text-2xl font-bold mb-2">
                    <span>Total</span>
                    <span className="text-red-500">£{total.toFixed(2)}</span>
                  </div>
                  {user && (
                    <p className="text-sm text-yellow-500 mb-4">You'll earn {Math.floor(total * 10)} points!</p>
                  )}
                  <button onClick={handleCheckout} className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold text-lg">
                    Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;