import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addItem(product));
    toast.success(`${product.title} added to cart!`, {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: true,
      theme: "dark",
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden bg-gray-50 p-4 shrink-0 flex items-center justify-center">
        <img 
          src={product.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'} 
          alt={product.title} 
          className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-md"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4 flex-grow">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 leading-tight group-hover:text-indigo-600 transition-colors">
            {product.title}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description || 'Premium quality product.'}</p>
        </div>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-2xl font-black text-gray-900">
            ${product.price}
          </span>
          <button 
            onClick={handleAddToCart}
            className="bg-gray-900 hover:bg-indigo-600 text-white p-3 rounded-2xl transition-colors duration-300 shadow-md hover:shadow-lg"
            aria-label="Add to cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const ProductCardSkeleton = () => (
  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-pulse h-[420px] flex flex-col">
    <div className="h-64 bg-gray-200 shrink-0" />
    <div className="p-6 flex flex-col gap-4 flex-grow">
      <div className="h-6 bg-gray-200 rounded-md w-3/4" />
      <div className="h-4 bg-gray-200 rounded-md w-full" />
      <div className="mt-auto flex justify-between items-center pt-4">
        <div className="h-8 bg-gray-200 rounded-md w-1/3" />
        <div className="h-12 bg-gray-200 rounded-2xl w-12" />
      </div>
    </div>
  </div>
);

export default ProductCard;
