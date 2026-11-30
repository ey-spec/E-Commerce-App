"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaBars,
  FaCartShopping,
  FaChevronDown,
  FaHeadset,
  FaMagnifyingGlass,
  FaRegHeart,
  FaRegUser,
  FaRightFromBracket,
  FaXmark,
} from "react-icons/fa6";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { signOut, useSession } from "next-auth/react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/Cart.context";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Brands", href: "/brands" },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
];

const categories = [
  { label: "All Categories", href: "/categories" },
  { label: "Electronics", href: "/products?category=6439d58a0049ad0b52b9003f" },
  {
    label: "Women's Fashion",
    href: "/products?category=6439d5b90049ad0b52b90048",
  },
  {
    label: "Men's Fashion",
    href: "/products?category=6439d2d167d9aa4ca970649f",
  },
  {
    label: "Beauty & Health",
    href: "/products?category=6439d40367d9aa4ca97064a8",
  },
];

export default function Navbar() {
  const { count: wishlistCount } = useWishlist();
  const { count: cartCount } = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { status } = useSession();

  const handleLogout = () => {
    close();
    signOut({ callbackUrl: "/login" });
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4 lg:gap-8">
          <Link href="/" className="shrink-0 flex items-center gap-2">
            <Image
              src="/freshcart-logo.png"
              alt="FreshCart"
              width={160}
              height={40}
            />
          </Link>

          {/* Desktop search */}
          <form className="hidden lg:flex flex-1 max-w-2xl">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                className="w-full px-5 py-3 pr-12 rounded-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm"
              />
              <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors">
                <FaMagnifyingGlass className="text-sm" />
              </span>
            </div>
          </form>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="relative group">
              <button className="flex items-center gap-1.5 text-gray-700 hover:text-primary-600 font-medium transition-colors py-2">
                Categories
                <FaChevronDown className="text-[10px] transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white border border-gray-100 rounded-xl shadow-xl py-2 min-w-[200px]">
                  {categories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="block px-4 py-2.5 text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 lg:gap-2">
            <Link
              href="/contact"
              className="hidden lg:flex items-center gap-2 pr-3 mr-2 border-r border-gray-200 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                <FaHeadset className="text-primary-600" />
              </div>
              <div className="text-xs">
                <div className="text-gray-400">Support</div>
                <div className="font-semibold text-gray-700">24/7 Help</div>
              </div>
            </Link>

            <Link
              href="/wishlist"
              title="Wishlist"
              className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
            >
              <FaRegHeart className="text-xl text-gray-500 group-hover:text-primary-600 transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              title="Cart"
              className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
            >
              <FaCartShopping className="text-xl text-gray-500 group-hover:text-primary-600 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {status === "authenticated" ? (
              <button
                onClick={handleLogout}
                className="hidden lg:flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors shadow-sm shadow-red-500/20"
              >
                <FaRightFromBracket className="text-xs" />
                Logout
              </button>
            ) : status === "unauthenticated" ? (
              <Link
                href="/login"
                className="hidden lg:flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors shadow-sm shadow-primary-600/20"
              >
                <FaRegUser className="text-xs" />
                Sign In
              </Link>
            ) : null}

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="lg:hidden ml-1 w-10 h-10 rounded-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-colors"
            >
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="w-80! max-w-[85vw] gap-0 p-0 overflow-y-auto"
        >
          <SheetHeader className="flex-row items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Link href="/" onClick={close} className="flex items-center gap-2">
              <Image
                src="/freshcart-logo.png"
                alt="FreshCart"
                width={160}
                height={40}
              />
            </Link>
            <SheetClose
              aria-label="Close menu"
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <FaXmark className="text-gray-600" />
            </SheetClose>
          </SheetHeader>

          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center">
                <FaMagnifyingGlass className="text-sm" />
              </span>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {mobileLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mx-4 border-t border-gray-100" />

          <div className="p-4 space-y-1">
            <Link
              href="/wishlist"
              onClick={close}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
                <FaRegHeart className="text-red-500" />
              </div>
              <span className="font-medium text-gray-700">Wishlist</span>
            </Link>
            <Link
              href="/cart"
              onClick={close}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-primary-50 flex items-center justify-center">
                <FaCartShopping className="text-primary-600" />
              </div>
              <span className="font-medium text-gray-700">Cart</span>
            </Link>
          </div>

          <div className="mx-4 border-t border-gray-100" />

          {status === "authenticated" ? (
            <div className="p-4">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors"
              >
                <FaRightFromBracket />
                Logout
              </button>
            </div>
          ) : status === "unauthenticated" ? (
            <div className="p-4 grid grid-cols-2 gap-3">
              <Link
                href="/login"
                onClick={close}
                className="flex items-center justify-center px-4 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={close}
                className="flex items-center justify-center px-4 py-3 rounded-xl border-2 border-primary-600 text-primary-600 font-semibold hover:bg-primary-50 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          ) : null}

          <Link
            href="/contact"
            onClick={close}
            className="mx-4 mb-4 p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3 hover:bg-primary-50 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <FaHeadset className="text-primary-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-700">
                Need Help?
              </div>
              <div className="text-sm text-primary-600">Contact Support</div>
            </div>
          </Link>
        </SheetContent>
      </Sheet>
    </header>
  );
}
