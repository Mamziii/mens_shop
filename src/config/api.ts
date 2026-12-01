import axios from "axios";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000";

/** نمونهٔ مرکزی axios برای کل پروژه */
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ---- Request: اضافه کردن خودکار توکن ----
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---- Response: مدیریت ۴۰۱ (توکن نامعتبر / منقضی) ----
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // فقط اگر الان در صفحه لاگین/ثبت‌نام نیستیم
      const path = window.location.pathname;
      if (path !== "/login" && path !== "/register") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);