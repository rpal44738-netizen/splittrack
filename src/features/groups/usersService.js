import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../firebase/client';

const SEARCH_LIMIT = 8;

const DEMO_USERS = [
  { uid: 'demo-u1', email: 'maya@example.com', displayName: 'Maya Chen' },
  { uid: 'demo-u2', email: 'jordan@example.com', displayName: 'Jordan Kim' },
  { uid: 'demo-u3', email: 'sam@example.com', displayName: 'Sam Patel' },
  { uid: 'demo-u4', email: 'alex@example.com', displayName: 'Alex Rivera' },
  { uid: 'demo-u5', email: 'priya@example.com', displayName: 'Priya Nair' },
];

export const searchUsersByEmail = async (rawQuery) => {
  const search = rawQuery.toLowerCase().trim();
  if (search.length < 2) return [];

  if (!isFirebaseConfigured) {
    return DEMO_USERS.filter((u) => u.email.includes(search));
  }

  const q = query(
    collection(db, 'users'),
    where('email', '>=', search),
    where('email', '<=', search + ''),
    orderBy('email'),
    limit(SEARCH_LIMIT),
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data());
};
