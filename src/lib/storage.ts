const STORAGE_KEYS = {
  BUSINESSES: 'sf_businesses',
  REVIEWS: 'sf_reviews',
  USER: 'sf_user',
  AUTH_STATE: 'sf_auth',
  FAVORITES: 'sf_favorites',
  COFRE_TRANSACTIONS: 'sf_cofre_tx',
  COFRE_LEADS: 'sf_cofre_leads',
  INVESTOR_LEADS: 'sf_investor_leads',
  REGISTRATION_LEADS: 'sf_registration_leads',
  DEMO_CHANGES: 'sf_demo_changes',
};

function safeGetItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function safeSetItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage full or unavailable
  }
}

export const storage = {
  get: {
    businesses: () => safeGetItem(STORAGE_KEYS.BUSINESSES, null),
    reviews: () => safeGetItem(STORAGE_KEYS.REVIEWS, []),
    user: () => safeGetItem(STORAGE_KEYS.USER, null),
    authState: () => safeGetItem(STORAGE_KEYS.AUTH_STATE, { isLoggedIn: false, role: null }),
    favorites: () => safeGetItem(STORAGE_KEYS.FAVORITES, []),
    cofreTransactions: () => safeGetItem(STORAGE_KEYS.COFRE_TRANSACTIONS, []),
    cofreLeads: () => safeGetItem(STORAGE_KEYS.COFRE_LEADS, []),
    investorLeads: () => safeGetItem(STORAGE_KEYS.INVESTOR_LEADS, []),
    registrationLeads: () => safeGetItem(STORAGE_KEYS.REGISTRATION_LEADS, []),
    demoChanges: () => safeGetItem(STORAGE_KEYS.DEMO_CHANGES, []),
  },
  set: {
    businesses: (data: unknown) => safeSetItem(STORAGE_KEYS.BUSINESSES, data),
    reviews: (data: unknown) => safeSetItem(STORAGE_KEYS.REVIEWS, data),
    user: (data: unknown) => safeSetItem(STORAGE_KEYS.USER, data),
    authState: (data: unknown) => safeSetItem(STORAGE_KEYS.AUTH_STATE, data),
    favorites: (data: unknown) => safeSetItem(STORAGE_KEYS.FAVORITES, data),
    cofreTransactions: (data: unknown) => safeSetItem(STORAGE_KEYS.COFRE_TRANSACTIONS, data),
    cofreLeads: (data: unknown) => safeSetItem(STORAGE_KEYS.COFRE_LEADS, data),
    investorLeads: (data: unknown) => safeSetItem(STORAGE_KEYS.INVESTOR_LEADS, data),
    registrationLeads: (data: unknown) => safeSetItem(STORAGE_KEYS.REGISTRATION_LEADS, data),
    demoChanges: (data: unknown) => safeSetItem(STORAGE_KEYS.DEMO_CHANGES, data),
  },
  add: {
    favorite: (businessId: string) => {
      const favs = safeGetItem<Favorite[]>(STORAGE_KEYS.FAVORITES, []);
      if (!favs.find(f => f.businessId === businessId)) {
        favs.push({ businessId, addedAt: new Date().toISOString() });
        safeSetItem(STORAGE_KEYS.FAVORITES, favs);
      }
    },
    cofreLead: (lead: unknown) => {
      const leads = safeGetItem(STORAGE_KEYS.COFRE_LEADS, []);
      leads.push({ ...lead, id: `cl_${Date.now()}`, createdAt: new Date().toISOString() });
      safeSetItem(STORAGE_KEYS.COFRE_LEADS, leads);
    },
    investorLead: (lead: unknown) => {
      const leads = safeGetItem(STORAGE_KEYS.INVESTOR_LEADS, []);
      leads.push({ ...lead, id: `il_${Date.now()}`, createdAt: new Date().toISOString() });
      safeSetItem(STORAGE_KEYS.INVESTOR_LEADS, leads);
    },
    registrationLead: (lead: unknown) => {
      const leads = safeGetItem(STORAGE_KEYS.REGISTRATION_LEADS, []);
      leads.push({ ...lead, id: `rl_${Date.now()}`, createdAt: new Date().toISOString() });
      safeSetItem(STORAGE_KEYS.REGISTRATION_LEADS, leads);
    },
    cofreTransaction: (tx: unknown) => {
      const txs = safeGetItem(STORAGE_KEYS.COFRE_TRANSACTIONS, []);
      txs.push({ ...tx, id: `tx_${Date.now()}`, createdAt: new Date().toISOString() });
      safeSetItem(STORAGE_KEYS.COFRE_TRANSACTIONS, txs);
    },
    demoChange: (change: unknown) => {
      const changes = safeGetItem(STORAGE_KEYS.DEMO_CHANGES, []);
      changes.push({ ...change, id: `dc_${Date.now()}`, createdAt: new Date().toISOString() });
      safeSetItem(STORAGE_KEYS.DEMO_CHANGES, changes);
    },
  },
  remove: {
    favorite: (businessId: string) => {
      const favs = safeGetItem<Favorite[]>(STORAGE_KEYS.FAVORITES, []);
      safeSetItem(STORAGE_KEYS.FAVORITES, favs.filter(f => f.businessId !== businessId));
    },
  },
  clear: {
    all: () => {
      Object.values(STORAGE_KEYS).forEach(key => {
        try { localStorage.removeItem(key); } catch {}
      });
    },
  },
};

import type { Favorite } from './types';
