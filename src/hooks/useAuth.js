import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';
import { setUser, setLoading } from '../redux/userSlice';

export const useAuth = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const userData = userDoc.exists() ? userDoc.data() : { role: 'user' };
          
          dispatch(setUser({
            uid: user.uid,
            email: user.email,
            role: userData.role,
          }));
        } catch (error) {
          console.error("Error fetching user data:", error);
          dispatch(setUser({
            uid: user.uid,
            email: user.email,
            role: 'user', // Default fallback
          }));
        }
      } else {
        dispatch(setUser(null));
      }
      dispatch(setLoading(false));
    });

    return () => unsubscribe();
  }, [dispatch]);
};
