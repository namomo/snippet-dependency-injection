import { useEffect } from 'react';
import { createUserRepository } from '../repositories/userRepository';
import { createUserService } from '../services/userService';
import { createUserStore } from '../stores/userStore';
import { UserDetails } from './UserDetails';
import { LoadingSpinner } from './LoadingSpinner';

// DI: 런타임 시점에 repository → service → store 연결
const userStore = createUserStore(
  createUserService(
    createUserRepository()
  )
);

export const UserProfile = () => {
  const { user, loading, fetchUser } = userStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (loading) return <LoadingSpinner />;
  return <UserDetails user={user} />;
};
