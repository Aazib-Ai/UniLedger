import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface AuthState {
    user: any | null;
    session: any | null;
    setAuth: (user: any, session: any) => void;
    clearAuth: () => void;
}

interface GroupsState {
    groups: any[];
    setGroups: (groups: any[]) => void;
}

interface ExpensesState {
    expenses: any[];
    setExpenses: (expenses: any[]) => void;
}

interface CampaignsState {
    campaigns: any[];
    setCampaigns: (campaigns: any[]) => void;
}

interface UniLedgerStore extends AuthState, GroupsState, ExpensesState, CampaignsState { }

export const useStore = create<UniLedgerStore>()(
    persist(
        (set) => ({
            // Auth Slice
            user: null,
            session: null,
            setAuth: (user, session) => set({ user, session }),
            clearAuth: () => set({ user: null, session: null }),

            // Groups Slice
            groups: [],
            setGroups: (groups) => set({ groups }),

            // Expenses Slice
            expenses: [],
            setExpenses: (expenses) => set({ expenses }),

            // Campaigns Slice
            campaigns: [],
            setCampaigns: (campaigns) => set({ campaigns }),
        }),
        {
            name: 'uniledger-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
