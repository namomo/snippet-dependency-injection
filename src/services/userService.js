export const createUserService = (repository) => ({
  getFormattedUser: async () => {
    const user = await repository.getUser();
    return {
      ...user,
      fullName: `${user.firstName} ${user.lastName}`,
    };
  },
});
