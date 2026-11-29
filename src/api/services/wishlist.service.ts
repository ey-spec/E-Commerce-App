// services/wishlist.service.ts (no "use server")
import { getMyToken } from "@/utils";
import { WishlistResponse } from "../types/wishlist";
import { cache } from "react";

export async function getWishlist(): Promise<WishlistResponse | null> {
  const token = await getMyToken();
  if (!token) return null;

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      headers: { token: token as string },
      cache: "no-store",
    });
    const json = await res.json();
    return res.ok ? json : null;
  } catch {
    return null;
  }
}
