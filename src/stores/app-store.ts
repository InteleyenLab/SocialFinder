import { create } from 'zustand';
import type { Business, Review, User, COFRETransaction, Lead, Favorite } from '@/lib/types';
import { BUSINESSES, REVIEWS, DEMO_USERS } from '@/data/mock-data';

// Bump this version when making breaking changes to stored data format
// to force localStorage invalidation and re-hydration from fresh defaults
const STORE_VERSION = 3;
const STORE_KEY = `sf_app_state_v${STORE_VERSION}`;

interface AppState {
  // Data
  businesses: Business[];
  reviews: Review[];
  user: User | null;
  isLoggedIn: boolean;
  favorites: Favorite[];
  cofreTransactions: COFRETransaction[];
  cofreLeads: Lead[];
  investorLeads: Lead[];
  registrationLeads: Lead[];
  demoChanges: Record<string, unknown>[];

  // Hydration
  hydrated: boolean;

  // Actions
  hydrate: () => void;
  login: (email: string, password: string) => { success: boolean; role?: string };
  logout: () => void;
  addFavorite: (businessId: string) => void;
  removeFavorite: (businessId: string) => void;
  isFavorite: (businessId: string) => boolean;
  addCOFRETransaction: (tx: Omit<COFRETransaction, 'id' | 'createdAt'>) => void;
  addCOFRELead: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  addInvestorLead: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  addRegistrationLead: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  addDemoChange: (change: Record<string, unknown>) => void;
  addReview: (review: Omit<Review, 'id'>) => void;
  updateBusiness: (businessId: string, updates: Partial<Business>) => void;
  removeReview: (reviewId: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  businesses: BUSINESSES,
  reviews: REVIEWS,
  user: null,
  isLoggedIn: false,
  favorites: [],
  cofreTransactions: [],
  cofreLeads: [],
  investorLeads: [],
  registrationLeads: [],
  demoChanges: [],
  hydrated: false,

  hydrate: () => {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem(STORE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge stored businesses with enriched defaults so new fields are always present
        const storedBiz = parsed.businesses || [];
        const businesses = BUSINESSES.map(enriched => {
          const stored = storedBiz.find((s: Business) => s.id === enriched.id);
          if (!stored) return enriched;
          // Merge: stored values take priority, but always use enriched image arrays
          // (stored images may point to missing local files like /images/b006-cover.png)
          const {
            coverImage: _storedCover,
            feed: _storedFeed,
            posts: _storedPosts,
            stories: _storedStories,
            ...rest
          } = stored as Business & { coverImage?: string; feed?: string[]; posts?: unknown[]; stories?: unknown[] };
          return { ...enriched, ...rest };
        });
        set({
          favorites: parsed.favorites || [],
          cofreTransactions: parsed.cofreTransactions || [],
          cofreLeads: parsed.cofreLeads || [],
          investorLeads: parsed.investorLeads || [],
          registrationLeads: parsed.registrationLeads || [],
          demoChanges: parsed.demoChanges || [],
          reviews: parsed.reviews || REVIEWS,
          businesses,
          user: parsed.user || null,
          isLoggedIn: parsed.isLoggedIn || false,
          hydrated: true,
        });
      } else {
        set({ hydrated: true });
      }
    } catch {
      set({ hydrated: true });
    }
  },

  login: (email: string, _password: string) => {
    let role = 'buyer';
    let user: User | null = null;

    if (email === 'vendedor@socialfinder.co') {
      user = DEMO_USERS.seller;
      role = 'seller';
    } else if (email === 'comprador@socialfinder.co') {
      user = DEMO_USERS.buyer;
      role = 'buyer';
    } else if (email === 'admin@socialfinder.co') {
      user = DEMO_USERS.admin;
      role = 'admin';
    } else {
      user = { id: `u_${Date.now()}`, name: email.split('@')[0], email, role: 'buyer' };
      role = 'buyer';
    }

    set({ user, isLoggedIn: true });
    persistState(get());

    // Synchronize auth cookie for middleware protection
    if (typeof document !== 'undefined') {
      const isHttps = window.location.protocol === 'https:';
      const secureFlag = isHttps ? '; Secure' : '';
      document.cookie = `sf_auth_session=${encodeURIComponent(user.id)}; path=/; max-age=86400; SameSite=Lax${secureFlag}`;
      document.cookie = `sf_auth_role=${encodeURIComponent(role)}; path=/; max-age=86400; SameSite=Lax${secureFlag}`;
    }

    return { success: true, role };
  },

  logout: () => {
    set({ user: null, isLoggedIn: false });
    persistState(get());

    if (typeof document !== 'undefined') {
      document.cookie = 'sf_auth_session=; path=/; max-age=0; SameSite=Lax';
      document.cookie = 'sf_auth_role=; path=/; max-age=0; SameSite=Lax';
    }
  },

  addFavorite: (businessId: string) => {
    const favs = get().favorites;
    if (!favs.find(f => f.businessId === businessId)) {
      const newFavs = [...favs, { businessId, addedAt: new Date().toISOString() }];
      set({ favorites: newFavs });
      persistState(get());
    }
  },

  removeFavorite: (businessId: string) => {
    const newFavs = get().favorites.filter(f => f.businessId !== businessId);
    set({ favorites: newFavs });
    persistState(get());
  },

  isFavorite: (businessId: string) => {
    return get().favorites.some(f => f.businessId === businessId);
  },

  addCOFRETransaction: (tx) => {
    const newTx: COFRETransaction = { ...tx, id: `tx_${Date.now()}`, createdAt: new Date().toISOString() };
    const txs = [...get().cofreTransactions, newTx];
    set({ cofreTransactions: txs });
    persistState(get());
  },

  addCOFRELead: (lead) => {
    const newLead: Lead = { ...lead, id: `cl_${Date.now()}`, createdAt: new Date().toISOString() };
    const leads = [...get().cofreLeads, newLead];
    set({ cofreLeads: leads });
    persistState(get());
  },

  addInvestorLead: (lead) => {
    const newLead: Lead = { ...lead, id: `il_${Date.now()}`, createdAt: new Date().toISOString() };
    const leads = [...get().investorLeads, newLead];
    set({ investorLeads: leads });
    persistState(get());
  },

  addRegistrationLead: (lead) => {
    const newLead: Lead = { ...lead, id: `rl_${Date.now()}`, createdAt: new Date().toISOString() };
    const leads = [...get().registrationLeads, newLead];
    set({ registrationLeads: leads });
    persistState(get());
  },

  addDemoChange: (change) => {
    const changes = [...get().demoChanges, { ...change, id: `dc_${Date.now()}`, createdAt: new Date().toISOString() }];
    set({ demoChanges: changes });
    persistState(get());
  },

  addReview: (review) => {
    const newReview: Review = { ...review, id: `r_${Date.now()}` };
    const reviews = [...get().reviews, newReview];
    set({ reviews });
    persistState(get());
  },

  updateBusiness: (businessId, updates) => {
    const businesses = get().businesses.map(b =>
      b.id === businessId ? { ...b, ...updates } : b
    );
    set({ businesses });
    persistState(get());
  },

  removeReview: (reviewId) => {
    const reviews = get().reviews.filter(r => r.id !== reviewId);
    set({ reviews });
    persistState(get());
  },
}));

function persistState(state: AppState) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      favorites: state.favorites,
      cofreTransactions: state.cofreTransactions,
      cofreLeads: state.cofreLeads,
      investorLeads: state.investorLeads,
      registrationLeads: state.registrationLeads,
      demoChanges: state.demoChanges,
      reviews: state.reviews,
      businesses: state.businesses,
      // Minimal session footprint to prevent sensitive session exposure
      user: state.user ? { id: state.user.id, name: state.user.name, role: state.user.role } : null,
      isLoggedIn: state.isLoggedIn,
    }));
  } catch {
    // Storage full or unavailable
  }
}
