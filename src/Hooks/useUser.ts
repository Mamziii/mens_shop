import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../Context/useAuth";
import type { User, UserUpDateFormData } from "../types";
import { api } from "../config/api";
import toast from "react-hot-toast";

export const useUsers = () => {
  const { token, login } = useAuth();
  const queryClient = useQueryClient();

  const fetchUsers = async (): Promise<User[]> => {
    const res = await api.get<User[]>("/users");
    return res.data;
  };

  const {
    data: users,
    isLoading,
    isError,
    error,
  } = useQuery<User[], Error>({
    queryKey: ["usersList"],
    queryFn: fetchUsers,
    enabled: !!token,
  });

  const deleteUser = useMutation({
    mutationFn: (userId: number) => api.delete(`/users/${userId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usersList"] });
      toast.success("کاربر حذف شد");
    },
  });

  const updateUser = useMutation({
    mutationFn: async ({
      userId,
      data,
    }: {
      userId: number;
      data: UserUpDateFormData;
    }): Promise<User> => {
      const res = await api.patch<User>(`/users/${userId}`, data);
      return res.data;
    },
    onSuccess: (updatedUser) => {
      queryClient.invalidateQueries({ queryKey: ["usersList"] });
      if (token) {
        login(token, updatedUser);
      }
      toast.success("اطلاعات به‌روزرسانی شد");
    },
    onError: () => {
      toast.error("خطا در به‌روزرسانی اطلاعات");
    },
  });

  return {
    users,
    isLoading,
    isError,
    error,
    deleteUser,
    updateUser,
  };
};