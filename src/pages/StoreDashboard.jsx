import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { toast } from 'react-toastify';
import { Store, PlusSquare, Package, Trash2, Edit3, Image as ImageIcon } from 'lucide-react';

const StoreDashboard = () => {
  const [activeTab, setActiveTab] = useState('manage'); // 'manage' or 'add'
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // For now, let's fetch all products to give Store Handlers an overview
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsData);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load store inventory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'manage') {
      fetchProducts();
    }
  }, [activeTab]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!title || !price || !description || !imageUrl) {
      toast.error("Please fill all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'products'), {
        title,
        price: parseFloat(price),
        description,
        image: imageUrl,
        status: 'pending' // Admin approval required!
      });
      
      toast.success("Product submitted for approval!", { theme: "dark" });
      setTitle('');
      setPrice('');
      setDescription('');
      setImageUrl('');
      setActiveTab('manage'); // switch back to manage view
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("Failed to add product");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if(!window.confirm("Are you sure you want to delete this product?")) return;
    
    try {
      await deleteDoc(doc(db, 'products', id));
      toast.success("Product deleted successfully");
      setProducts(products.filter(p => p.id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-6 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
            <Store size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Store Portal</h1>
            <p className="text-gray-500 font-medium mt-1">Manage listings and monitor inventory status.</p>
          </div>
        </div>
        
        <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
          <button 
            onClick={() => setActiveTab('manage')}
            className={`flex items-center gap-2 font-bold py-3 px-6 rounded-xl transition-all ${activeTab === 'manage' ? 'bg-white text-gray-900 shadow-md transform scale-[1.02]' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Package size={18} />
            Inventory
          </button>
          <button 
            onClick={() => setActiveTab('add')}
            className={`flex items-center gap-2 font-bold py-3 px-6 rounded-xl transition-all ${activeTab === 'add' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 transform scale-[1.02]' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <PlusSquare size={18} />
            Add Gear
          </button>
        </div>
      </div>

      {/* Add Product Form */}
      {activeTab === 'add' && (
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-gradient-to-r from-gray-50 to-white px-8 py-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-800">Submit New Product</h2>
            <p className="text-gray-500 text-sm mt-1">Products will require admin approval before going live.</p>
          </div>
          
          <form onSubmit={handleAddProduct} className="p-8 max-w-3xl mx-auto space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Product Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Wireless Noise Cancelling Headphones"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-indigo-600 focus:ring-0 outline-none transition-all font-medium"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Price ($)</label>
              <input 
                type="number" 
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="299.99"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-indigo-600 focus:ring-0 outline-none transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Image URL</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <ImageIcon size={20} className="text-gray-400" />
                </div>
                <input 
                  type="url" 
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full pl-12 pr-5 py-4 rounded-xl border-2 border-gray-100 focus:border-indigo-600 focus:ring-0 outline-none transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your product's features and benefits..."
                rows="4"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-indigo-600 focus:ring-0 outline-none transition-all font-medium resize-none"
              ></textarea>
            </div>

            <div className="pt-4 border-t border-gray-50 flex justify-end">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-10 rounded-xl transition-all shadow-lg hover:shadow-indigo-200 hover:-translate-y-1"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <PlusSquare size={20} />
                )}
                {isSubmitting ? 'Submitting...' : 'Submit to Board'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Inventory Map */}
      {activeTab === 'manage' && (
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/80 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-3">
              All Products
              <span className="bg-indigo-100 text-indigo-700 py-1 px-3 rounded-full text-sm">
                {products.length} entries
              </span>
            </h2>
          </div>
          
          {loading ? (
             <div className="p-20 flex justify-center">
               <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
             </div>
          ) : products.length === 0 ? (
            <div className="p-24 text-center">
               <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-50 text-gray-400 rounded-full mb-6">
                 <Package size={40} />
               </div>
               <h3 className="text-2xl font-bold text-gray-900">Your inventory is empty</h3>
               <p className="text-gray-500 font-medium mt-2 mb-6">You haven't listed any gear yet.</p>
               <button onClick={() => setActiveTab('add')} className="font-bold text-indigo-600 hover:text-indigo-800 underline underline-offset-4">List your first product</button>
             </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 text-gray-500 text-sm uppercase tracking-wider font-bold">
                    <th className="p-6 font-semibold">Item</th>
                    <th className="p-6 font-semibold">Price</th>
                    <th className="p-6 font-semibold">Status</th>
                    <th className="p-6 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-100 p-2 shrink-0 flex items-center justify-center">
                            <img src={product.image} alt={product.title} className="max-h-full object-contain" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-base line-clamp-1">{product.title}</p>
                            <p className="text-sm text-gray-400 font-medium line-clamp-1 max-w-sm mt-0.5">{product.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6 font-black text-gray-900">${product.price}</td>
                      <td className="p-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                          ${product.status === 'approved' ? 'bg-green-100 text-green-700' : 
                            product.status === 'rejected' ? 'bg-red-100 text-red-700' : 
                            'bg-amber-100 text-amber-700'}
                        `}>
                          {product.status}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            className="p-2 text-gray-400 hover:text-indigo-600 bg-white hover:bg-indigo-50 rounded-lg transition-colors shadow-sm border border-gray-100"
                            title="Edit Component (Coming Soon)"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-gray-400 hover:text-rose-600 bg-white hover:bg-rose-50 rounded-lg transition-colors shadow-sm border border-gray-100"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StoreDashboard;
