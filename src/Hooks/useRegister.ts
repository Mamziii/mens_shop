import { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import type { RegisterFormData, RegisterResponse } from "../types";
import { api } from "../config/api";
import toast from "react-hot-toast";

export default function useRegister() {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (data: RegisterFormData): Promise<RegisterResponse> => {
      const res = await api.post<RegisterResponse>("/register", {
        firstName: data.firstName,
        lastName: data.lastName,
        username: data.username,
        email: data.email,
        password: data.password,
        gender: data.gender,
        role: "user",
      });
      return res.data;
    },
    onSuccess: () => {
      toast.success("ثبت‌نام با موفقیت انجام شد. وارد شوید.");
      navigate("/login");
    },
    onError: (err: unknown) => {
      toast.error("ثبت‌نام ناموفق بود");
      if (err instanceof AxiosError) {
        console.log(err.response?.data || err.message);
      } else if (err instanceof Error) {
        console.log(err.message);
      }
    },
  });

  return mutation;
}