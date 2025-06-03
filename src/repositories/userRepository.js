import { getUserApi } from '../api/userApi';

export const createUserRepository = () => ({
  getUser: async () => {
    return await getUserApi();
  },
});