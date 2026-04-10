import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs, doc, updateDoc, addDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { toast } from 'react-toastify';
import { CheckCircle, XCircle, Plus, LayoutDashboard } from 'lucide-react';

const AdminDashboard = () => {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingProducts = async () => {
    try {
      const q = query(collection(db, 'products'), where('status', '==', 'pending'));
      const querySnapshot = await getDocs(q);
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPendingProducts(productsData);
    } catch (error) {
      console.error("Error fetching pending products:", error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  const handleApprove = async (id) => {
    try {
      const productRef = doc(db, 'products', id);
      await updateDoc(productRef, { status: 'approved' });
      toast.success("Product approved!", { theme: "dark" });
      setPendingProducts(pendingProducts.filter(p => p.id !== id));
    } catch (error) {
      toast.error("Error approving product");
      console.error(error);
    }
  };

  const handleReject = async (id) => {
    try {
      const productRef = doc(db, 'products', id);
      await updateDoc(productRef, { status: 'rejected' });
      toast.info("Product rejected");
      setPendingProducts(pendingProducts.filter(p => p.id !== id));
    } catch (error) {
      toast.error("Error rejecting product");
    }
  };

  const seedDummyData = async () => {
    try {
      const dummyProducts = [
        {
          title: "Sony WH-1000XM5 Next-Gen Headphones",
          price: 348.00,
          image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
          description: "Industry leading noise cancellation, perfectly designed.",
          status: "pending"
        },
        {
          title: "Minimalist Mechanical Keyboard Pro",
          price: 159.99,
          image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
          description: "Tactile feedback with premium double-shot PBT keycaps.",
          status: "pending"
        },
        {
          title: "Smart Watch Elite Series 8",
          price: 399.00,
          image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80",
          description: "Advanced health monitoring with always-on retina display.",
          status: "pending"
        }
      ];

      for (const prod of dummyProducts) {
        await addDoc(collection(db, 'products'), prod);
      }
      toast.success("Added dummy products!", { theme: "dark" });
      fetchPendingProducts();
    } catch (error) {
      toast.error("Failed to add dummy data");
      console.error(error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-6 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
            <LayoutDashboard size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Admin Portal</h1>
            <p className="text-gray-500 font-medium mt-1">Review & approve community submitted gear.</p>
          </div>
        </div>
        
        <button 
          onClick={seedDummyData}
          className="flex items-center justify-center gap-2 bg-gray-900 text-white hover:bg-indigo-600 font-bold py-4 px-6 rounded-2xl transition-colors shadow-md group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" />
          Seed Dummy Data
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/80">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-3">
            Pending Board
            <span className="bg-indigo-100 text-indigo-700 py-1 px-3 rounded-full text-sm">
              {pendingProducts.length} items
            </span>
          </h2>
        </div>
        
        {loading ? (
          <div className="p-20 flex justify-center">
            <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : pendingProducts.length === 0 ? (
          <div className="p-24 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-500 rounded-full mb-6">
              <CheckCircle size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">All caught up!</h3>
            <p className="text-gray-500 font-medium mt-2">No products currently awaiting approval.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {pendingProducts.map((product) => (
              <div key={product.id} className="p-8 flex flex-col md:flex-row items-center gap-8 hover:bg-gray-50/50 transition-colors">
                <div className="w-40 h-40 bg-white border border-gray-100 rounded-[2rem] shadow-sm overflow-hidden shrink-0 flex items-center justify-center p-4">
                  <img src={product.image} alt={product.title} className="max-h-full object-contain" />
                </div>
                
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-900">{product.title}</h3>
                  <p className="text-gray-500 font-medium mt-2 line-clamp-2 max-w-2xl">{product.description}</p>
                  <p className="text-3xl font-black text-indigo-600 mt-4">${product.price}</p>
                </div>
                
                <div className="flex sm:flex-row flex-col gap-4 w-full md:w-auto">
                  <button 
                    onClick={() => handleReject(product.id)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border-2 border-red-100 text-red-500 hover:bg-red-50 hover:border-red-200 font-bold py-4 px-6 rounded-2xl transition-colors"
                  >
                    <XCircle size={22} />
                    Reject
                  </button>
                  <button 
                    onClick={() => handleApprove(product.id)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
                  >
                    <CheckCircle size={22} />
                    Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
