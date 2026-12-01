import { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../Context/useAuth";
import type { LoginFormData, LoginResponse } from "../types";
import { api } from "../config/api";
import toast from "react-hot-toast";

export default function useLogin() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // اگر از صفحه محافظت‌شده آمده، بعد از لاگین برگردد
  const from =
    (location.state as { from?: string } | null)?.from || "/";

  const mutation = useMutation({
    mutationFn: async (data: LoginFormData): Promise<LoginResponse> => {
      const res = await api.post<LoginResponse>("/login", {
        email: data.email,
        password: data.password,
      });
      return res.data;
    },
    onSuccess: (data) => {
      const { accessToken, user } = data;
      auth.login(accessToken, user);
      toast.success("با موفقیت وارد شدید");
      navigate(from, { replace: true });
    },
    onError: (err: unknown) => {
      toast.error("ورود ناموفق بود");
      if (err instanceof AxiosError) {
        console.log(err.response?.data || err.message);
      } else if (err instanceof Error) {
        console.log(err.message);
      }
    },
  });

  return mutation;
}