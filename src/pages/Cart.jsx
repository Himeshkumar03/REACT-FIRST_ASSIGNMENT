import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity, clearCart } from '../redux/cartSlice';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { toast } from 'react-toastify';
import { Trash2, Plus, Minus, CreditCard, ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { items, totalAmount } = useSelector(state => state.cart);
  const { currentUser } = useSelector(state => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!currentUser) {
      toast.info("Please login to checkout");
      navigate('/login');
      return;
    }
    
    if (items.length === 0) return;

    try {
      await addDoc(collection(db, 'orders'), {
        userId: currentUser.uid,
        items,
        totalAmount,
        createdAt: serverTimestamp(),
        status: 'completed'
      });
      
      dispatch(clearCart());
      toast.success("Order placed successfully! 🎉", { theme: "dark" });
      navigate('/');
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("Failed to place order. Please try again.");
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
        <ShoppingCart size={64} className="text-gray-300 mb-6" />
        <h2 className="text-3xl font-black text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">Looks like you haven't added any premium tech to your cart yet.</p>
        <Link to="/" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-full shadow-md transition-transform hover:-translate-y-1">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black text-gray-900 mb-10 tracking-tight">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-grow">
          <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
            {items.map((item, index) => (
              <div key={item.id} className={`p-8 flex flex-col sm:flex-row items-center gap-8 ${index !== items.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="w-32 h-32 bg-gray-50 rounded-2xl flex items-center justify-center p-2 shrink-0">
                  <img src={item.image} alt={item.title} className="max-h-full object-contain" />
                </div>
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="text-indigo-600 font-black text-xl mt-2">${item.price}</p>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="flex items-center bg-gray-50 rounded-full border border-gray-200">
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                      className="p-3 hover:text-indigo-600 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center font-bold text-gray-800">{item.quantity}</span>
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                      className="p-3 hover:text-indigo-600 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => dispatch(removeItem(item.id))}
                    className="p-3 text-red-400 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 sticky top-32">
            <h2 className="text-2xl font-black text-gray-900 mb-8">Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600 font-medium">
                <span>Subtotal ({items.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-medium">
                <span>Shipping</span>
                <span className="text-green-500 bg-green-50 px-2 py-1 rounded">Free</span>
              </div>
              <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-4xl font-black text-gray-900">${totalAmount.toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-gray-900 hover:bg-indigo-600 text-white font-bold py-5 px-6 rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_30px_rgba(79,70,229,0.3)] transition-all duration-300 flex items-center justify-center gap-3 hover:-translate-y-1"
            >
              <CreditCard size={22} />
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
