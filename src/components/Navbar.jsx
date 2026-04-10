import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, LogOut, User as UserIcon } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { logout } from '../redux/userSlice';

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const user = useSelector(state => state.user.currentUser);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-black tracking-tight text-indigo-600 hover:text-indigo-800 transition-colors">
            TechShop.
          </Link>
          
          <div className="flex items-center space-x-8">
            <Link to="/cart" className="relative text-gray-600 hover:text-indigo-600 transition group">
              <ShoppingCart size={24} className="group-hover:scale-110 transition-transform"/>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-6">
                {user.role === 'store' && (
                  <Link to="/store" className="text-sm font-semibold text-gray-700 hover:text-indigo-600 transition">
                    Store Portal
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-sm font-semibold text-rose-600 hover:text-rose-800 transition">
                    Admin Panel
                  </Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="flex items-center text-gray-500 hover:text-rose-500 transition tooltip"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center space-x-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full hover:bg-indigo-100 transition-colors font-semibold">
                <UserIcon size={18} />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
