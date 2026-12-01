import { AxiosError } from "axios";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Order, CartItem, Product } from "../types";
import { api } from "../config/api";
import toast from "react-hot-toast";

export default function useOrder(cart: CartItem[]) {
  const { clear } = useCart();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (order: Order) => {
      for (const item of cart) {
        const productRes = await api.get<Product>(
          `/products/${item.productID}`
        );
        const product = productRes.data;

        if (product.quantity < item.quantity) {
          throw new Error(`موجودی محصول "${product.title}" کافی نیست`);
        }

        await api.patch(`/products/${item.productID}`, {
          quantity: product.quantity - item.quantity,
        });
      }

      return await api.post("/orders", order);
    },
    onSuccess: () => {
      toast.success("سفارش با موفقیت ثبت شد");
      clear();
      queryClient.invalidateQueries();
      navigate("/سفارشات من");
    },
    onError: (error: unknown) => {
      console.error(error);
      let message = "خطا در ثبت سفارش";
      if (error instanceof Error) {
        message = error.message;
      } else if (error instanceof AxiosError) {
        message =
          (error.response?.data as { message?: string })?.message ||
          error.message;
      }
      toast.error(message);
    },
  });
}