import create from 'zustand';

export const createUserStore = (userService) =>
  create((set) => ({
    user: null,
    loading: false,

    fetchUser: async () => {
      set({ loading: true });
      try {
        const user = await userService.getFormattedUser();
        set({ user, loading: false });
      } catch (e) {
        console.error('Failed to fetch user:', e);
        set({ loading: false });
      }
    },
  }));
