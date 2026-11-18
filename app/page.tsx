
"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpLeft,
  BadgeCheck,
  Check,
  ChefHat,
  ChevronDown,
  Clock3,
  Flame,
  Heart,
  Leaf,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  Truck,
  Utensils,
  X,
  Zap,
} from "lucide-react";

import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: string;
  image: string;
  badge?: string;
  rating: number;
  time: string;
  popular?: boolean;
  spicy?: boolean;
};

type CartItem = {
  id: number;
  quantity: number;
};

const CATEGORIES = [
  { id: "all", label: "همه غذاها", icon: Utensils },
  { id: "burger", label: "برگر", icon: Flame },
  { id: "pizza", label: "پیتزا", icon: ChefHat },
  { id: "sandwich", label: "ساندویچ", icon: SandwichIcon },
  { id: "fried", label: "سوخاری", icon: Zap },
  { id: "drink", label: "نوشیدنی", icon: Leaf },
  { id: "dessert", label: "دسر", icon: Sparkles },
];

function SandwichIcon({ size = 20 }: { size?: number }) {
  return <Utensils size={size} />;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "دابل چیزبرگر مخصوص",
    description: "دو لایه گوشت گریل‌شده، پنیر چدار، سس اختصاصی و نان بریوش",
    price: 285000,
    oldPrice: 330000,
    category: "burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85",
    badge: "پرفروش",
    rating: 4.9,
    time: "۱۵ دقیقه",
    popular: true,
  },
  {
    id: 2,
    name: "برگر کلاسیک حامیکس",
    description: "گوشت تازه، کاهو، گوجه، خیارشور و سس مخصوص حامیکس",
    price: 235000,
    category: "burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85",
    rating: 4.8,
    time: "۱۲ دقیقه",
  },
  {
    id: 3,
    name: "پیتزا پپرونی",
    description: "پپرونی ایتالیایی، پنیر موزارلا و سس گوجه دست‌ساز",
    price: 345000,
    category: "pizza",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900&q=85",
    badge: "محبوب",
    rating: 4.9,
    time: "۲۰ دقیقه",
    popular: true,
    spicy: true,
  },
  {
    id: 4,
    name: "پیتزا مخصوص حامیکس",
    description: "ترکیب گوشت، قارچ، فلفل دلمه‌ای و پنیر ویژه",
    price: 385000,
    category: "pizza",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900&q=85",
    rating: 4.7,
    time: "۲۲ دقیقه",
  },
  {
    id: 5,
    name: "ساندویچ چیکن گریل",
    description: "مرغ گریل‌شده، سبزیجات تازه و سس سیر",
    price: 215000,
    category: "sandwich",
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&q=85",
    rating: 4.8,
    time: "۱۲ دقیقه",
  },
  {
    id: 6,
    name: "چیکن استریپس",
    description: "فیله مرغ سوخاری با روکش ترد و سس مخصوص",
    price: 265000,
    category: "fried",
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?w=900&q=85",
    badge: "پیشنهاد سرآشپز",
    rating: 4.9,
    time: "۱۸ دقیقه",
    popular: true,
  },
  {
    id: 7,
    name: "لیموناد طبیعی",
    description: "لیمو تازه، نعناع و یخ؛ خنک و تازه",
    price: 85000,
    category: "drink",
    image:
      "https://yourimageshare.com/ib/wJFC3tFf79.jpg",
    rating: 4.7,
    time: "۵ دقیقه",
  },
  {
    id: 8,
    name: "چیزکیک کلاسیک",
    description: "چیزکیک لطیف با سس توت‌فرنگی",
    price: 145000,
    category: "dessert",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85",
    rating: 4.9,
    time: "۵ دقیقه",
  },
];

const DELIVERY_FEE = 45000;
const FREE_DELIVERY_LIMIT = 700000;

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value);

const formatPrice = (value: number) =>
  `${formatNumber(value)} تومان`;

function normalizeCart(value: unknown): CartItem[] {
  let items: unknown[] = [];

  if (Array.isArray(value)) {
    items = value;
  } else if (value && typeof value === "object") {
    const data = value as Record<string, unknown>;

    if (Array.isArray(data.items)) {
      items = data.items;
    } else if (Array.isArray(data.cart)) {
      items = data.cart;
    } else {
      items = Object.entries(data)
        .filter(([key]) => /^\d+$/.test(key))
        .map(([id, quantity]) => ({ id, quantity }));
    }
  }

  return items
    .map((item) => {
      if (!item || typeof item !== "object") return null;

      const data = item as Record<string, unknown>;

      const id = Number(data.id);
      const quantity = Number(
        data.quantity ?? data.qty ?? data.count ?? 1
      );

      if (
        !Number.isInteger(id) ||
        !Number.isFinite(quantity) ||
        quantity <= 0
      ) {
        return null;
      }

      return { id, quantity: Math.floor(quantity) };
    })
    .filter((item): item is CartItem => item !== null);
}

export default function Home() {
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [ready, setReady] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
  try {
    const savedCart = localStorage.getItem("hamix-cart");
    const savedFavorites = localStorage.getItem("hamix-favorites");

    if (savedCart) {
      setCart(normalizeCart(JSON.parse(savedCart)));
    }

    if (savedFavorites) {
      const parsed = JSON.parse(savedFavorites);

      setFavorites(
        Array.isArray(parsed)
          ? parsed.map(Number).filter(Number.isInteger)
          : []
      );
    }
  } catch (error) {
    console.error("Hamix storage error:", error);

    setCart([]);
    setFavorites([]);
  }

  setReady(true);
}, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2300);
  };

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    if (favoritesOnly) {
      result = result.filter((p) => favorites.includes(p.id));
    }

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort(
        (a, b) => Number(b.popular) - Number(a.popular)
      );
    }

    return result;
  }, [category, favoritesOnly, favorites, search, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_LIMIT
      ? 0
      : DELIVERY_FEE;

  const total = subtotal + deliveryFee;

  const freeDeliveryProgress = Math.min(
    100,
    (subtotal / FREE_DELIVERY_LIMIT) * 100
  );

  const addToCart = (id: number) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === id);

      if (exists) {
        return current.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { id, quantity: 1 }];
    });

    const product = PRODUCTS.find((p) => p.id === id);
    notify(`${product?.name} به سبد اضافه شد`);
  };

  const changeQuantity = (id: number, amount: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const clearCart = () => {
    setCart([]);
    notify("سبد خرید خالی شد");
  };

  const handleCheckout = () => {
    if (!cart.length) return;
    setOrderDone(true);
    notify("سفارش شما آماده ثبت است");
  };

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#FAF8F4] text-[#252321]"
    >
      <style jsx global>{`
        * {
          font-family: "Vazirmatn", sans-serif;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #faf8f4;
        }

        ::selection {
          background: #e76b36;
          color: white;
        }

        ::-webkit-scrollbar {
          width: 7px;
        }

        ::-webkit-scrollbar-track {
          background: #faf8f4;
        }

        ::-webkit-scrollbar-thumb {
          background: #d9cfc2;
          border-radius: 20px;
        }

        .hero-glow {
          background:
            radial-gradient(
              circle at 80% 20%,
              rgba(231, 107, 54, 0.24),
              transparent 35%
            ),
            radial-gradient(
              circle at 10% 90%,
              rgba(231, 107, 54, 0.14),
              transparent 30%
            );
        }

        .food-image {
          transition: transform 0.7s cubic-bezier(.2,.8,.2,1);
        }

        .product-row:hover .food-image {
          transform: scale(1.08);
        }

        .soft-shadow {
          box-shadow: 0 15px 50px rgba(37, 35, 33, 0.055);
        }

        .orange-shadow {
          box-shadow: 0 12px 30px rgba(231, 107, 54, 0.24);
        }

        .hide-scrollbar {
          scrollbar-width: none;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* HEADER */}
      <div className="fixed inset-x-0 top-0 z-50">
        <div className="flex h-9 items-center justify-center bg-[#252321] px-4 text-center text-[10px] font-medium text-white sm:text-xs">
          <Sparkles size={13} className="ml-2 text-[#F2A17D]" />
          <span>
            طعم متفاوت، تجربه‌ای فراموش‌نشدنی
          </span>
          <span className="mx-2 text-white/30">|</span>
          <span className="text-[#F2A17D]">
            ارسال رایگان سفارش‌های بالای ۷۰۰ هزار تومان
          </span>
        </div>

        <header className="border-b border-[#EDE7DF] bg-[#FAF8F4]/95 backdrop-blur-xl">
          <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-4 sm:px-7 lg:px-12">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className="rounded-xl p-2 hover:bg-[#F0EAE2] lg:hidden"
                aria-label="منو"
              >
                <Menu size={21} />
              </button>

              <a href="#" className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E76B36] text-white orange-shadow">
                  <Utensils size={21} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-[23px] font-black tracking-[-1.5px]">
                    hamix<span className="text-[#E76B36]">.</span>
                  </div>
                  <div className="-mt-1 text-[9px] font-medium tracking-[2px] text-[#93877A]">
                    FOOD EXPERIENCE
                  </div>
                </div>
              </a>
            </div>

            <nav className="hidden items-center gap-9 text-[13px] font-semibold text-[#77716A] lg:flex">
              <a href="#home" className="transition hover:text-[#E76B36]">
                خانه
              </a>
              <a href="#menu" className="transition hover:text-[#E76B36]">
                منوی غذا
              </a>
              <a href="#story" className="transition hover:text-[#E76B36]">
                داستان حامیکس
              </a>
              <a href="#contact" className="transition hover:text-[#E76B36]">
                ارتباط با ما
              </a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  setFavoritesOnly(!favoritesOnly);
                  scrollToMenu();
                }}
                className={`relative flex h-10 w-10 items-center justify-center rounded-full transition ${
                  favoritesOnly
                    ? "bg-[#FBE9E0] text-[#E76B36]"
                    : "hover:bg-[#F0EAE2]"
                }`}
                aria-label="علاقه‌مندی‌ها"
              >
                <Heart
                  size={19}
                  fill={favoritesOnly ? "currentColor" : "none"}
                />
                {favorites.length > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#E76B36] px-1 text-[9px] font-bold text-white">
                    {formatNumber(favorites.length)}
                  </span>
                )}
              </button>

              <button
                onClick={() => setCartOpen(true)}
                className="relative flex h-10 items-center gap-2 rounded-full bg-[#252321] px-4 text-white transition hover:bg-[#E76B36]"
              >
                <ShoppingBag size={18} />
                <span className="hidden text-xs font-semibold sm:inline">
                  سبد خرید
                </span>
                <span className="flex h-[21px] min-w-[21px] items-center justify-center rounded-full bg-[#E76B36] px-1 text-[10px] font-bold text-white">
                  {formatNumber(cartCount)}
                </span>
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-b border-[#EDE7DF] bg-[#FAF8F4] px-6 py-5 shadow-xl lg:hidden"
            >
              {[
                ["خانه", "#home"],
                ["منوی غذا", "#menu"],
                ["داستان حامیکس", "#story"],
                ["ارتباط با ما", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenu(false)}
                  className="block border-b border-[#EDE7DF] py-3 text-sm font-semibold last:border-0"
                >
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* HERO */}
      <section
        id="home"
        className="relative mx-auto flex min-h-[790px] max-w-[1600px] items-center px-4 pb-12 pt-[150px] sm:px-8 lg:min-h-[850px] lg:px-14"
      >
        <div className="absolute inset-x-4 bottom-8 top-[125px] overflow-hidden rounded-[32px] bg-[#252321] sm:inset-x-8 lg:inset-x-14 lg:rounded-[42px]">
          <div className="hero-glow absolute inset-0" />
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/[0.06]" />
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#E76B36]/10 blur-[90px]" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-12 py-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 text-center text-white lg:order-1 lg:pr-12 lg:text-right"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-[11px] font-medium text-[#F2B294] backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#E76B36] shadow-[0_0_12px_#E76B36]" />
              تجربه‌ای فراتر از یک سفارش ساده
            </div>

            <h1 className="text-[43px] font-black leading-[1.45] tracking-tight sm:text-6xl lg:text-[76px]">
              یک گاز،
              <br />
              <span className="text-[#E9855A]">یک دنیای</span>
              <br />
              متفاوت.
            </h1>

            <p className="mx-auto mt-6 max-w-[470px] text-[13px] leading-8 text-white/55 sm:text-base lg:mx-0">
              بهترین طعم‌ها از بهترین مواد اولیه شروع می‌شوند.
              در حامیکس هر سفارش یک تجربه خوشمزه و متفاوت است.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                onClick={scrollToMenu}
                className="group flex items-center gap-3 rounded-full bg-[#E76B36] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_35px_rgba(231,107,54,.28)] transition hover:-translate-y-1 hover:bg-[#F07D4A]"
              >
                مشاهده منو
                <ArrowLeft
                  size={18}
                  className="transition group-hover:-translate-x-1"
                />
              </button>

              <a
                href="#story"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                درباره حامیکس
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center gap-7 lg:justify-start">
              <div>
                <div className="text-2xl font-black text-white">
                  {formatNumber(4)}
                  <span className="text-[#E9855A]">.۹</span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-white/45">
                  <Star size={12} fill="#E9855A" className="text-[#E9855A]" />
                  امتیاز مشتریان
                </div>
              </div>
              <div className="h-9 w-px bg-white/15" />
              <div>
                <div className="text-2xl font-black text-white">
                  {formatNumber(100)}
                  <span className="text-[#E9855A]">٪</span>
                </div>
                <div className="mt-1 text-[10px] text-white/45">
                  مواد اولیه تازه
                </div>
              </div>
              <div className="h-9 w-px bg-white/15" />
              <div>
                <div className="text-2xl font-black text-white">
                  {formatNumber(15)}
                  <span className="text-[#E9855A]">+</span>
                </div>
                <div className="mt-1 text-[10px] text-white/45">
                  تنوع طعم‌ها
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative order-1 mx-auto w-full max-w-[470px] lg:order-2"
          >
            <div className="absolute inset-4 rounded-full bg-[#E76B36]/30 blur-[70px]" />

            <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-white/[0.08] p-2 shadow-[0_30px_100px_rgba(0,0,0,.4)]">
              <div className="h-full w-full overflow-hidden rounded-full">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=90"
                  alt="همبرگر مخصوص حامیکس"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-1 top-[18%] flex items-center gap-3 rounded-2xl border border-white/10 bg-[#35312D]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:-right-10"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E76B36] text-white">
                <Flame size={20} />
              </div>
              <div>
                <div className="text-xs font-bold text-white">
                  طعم واقعی
                </div>
                <div className="mt-1 text-[10px] text-white/45">
                  تازه و اختصاصی
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute -bottom-1 left-0 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#35312D]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:-left-9"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#E76B36]">
                <Star size={20} fill="currentColor" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">
                  انتخاب مشتریان
                </div>
                <div className="mt-1 text-[10px] text-white/45">
                  محبوب‌ترین طعم‌ها
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto grid max-w-[1350px] grid-cols-2 gap-3 px-4 py-8 sm:px-8 lg:grid-cols-4 lg:px-12">
        {[
          {
            icon: Truck,
            title: "ارسال سریع",
            desc: "در کوتاه‌ترین زمان",
          },
          {
            icon: Leaf,
            title: "مواد اولیه تازه",
            desc: "کیفیت در هر لقمه",
          },
          {
            icon: ChefHat,
            title: "آماده‌سازی حرفه‌ای",
            desc: "با دقت و عشق",
          },
          {
            icon: BadgeCheck,
            title: "کیفیت تضمین‌شده",
            desc: "رضایت اولویت ماست",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-2xl border border-[#EDE7DF] bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg sm:p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FBECE5] text-[#E76B36]">
              <item.icon size={21} />
            </div>
            <div>
              <div className="text-xs font-bold sm:text-sm">
                {item.title}
              </div>
              <div className="mt-1 text-[10px] text-[#9B938A] sm:text-xs">
                {item.desc}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* MENU */}
      <section
        id="menu"
        className="mx-auto max-w-[1440px] scroll-mt-32 px-4 pb-24 pt-20 sm:px-8 lg:px-12"
      >
        <div className="mb-10 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-right">
          <div>
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold text-[#E76B36] sm:justify-start">
              <span className="h-px w-7 bg-[#E76B36]" />
              THE MENU
              <span className="h-px w-7 bg-[#E76B36] sm:hidden" />
            </div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              انتخاب خوشمزه‌ی تو
              <span className="text-[#E76B36]">.</span>
            </h2>
            <p className="mt-3 text-xs text-[#9B938A] sm:text-sm">
              از بین طعم‌های اختصاصی حامیکس مورد علاقه‌ات رو پیدا کن.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#EDE7DF] bg-white px-4 py-2.5 text-xs text-[#7B746D]">
            <Clock3 size={15} className="text-[#E76B36]" />
            آماده‌سازی تازه و روزانه
          </div>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-2 hide-scrollbar lg:hidden">
          {CATEGORIES.map((item) => {
            const Icon = item.icon;
            const active = category === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setCategory(item.id);
                  setFavoritesOnly(false);
                }}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-3 text-xs font-bold transition ${
                  active
                    ? "bg-[#252321] text-white shadow-lg"
                    : "border border-[#EDE7DF] bg-white text-[#77716A]"
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-7 lg:grid-cols-[230px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-[125px] rounded-[25px] border border-[#EDE7DF] bg-white p-4 soft-shadow">
              <div className="mb-5 flex items-center justify-between px-2">
                <h3 className="text-sm font-black">دسته‌بندی‌ها</h3>
                <SlidersHorizontal size={17} className="text-[#E76B36]" />
              </div>

              <div className="space-y-1">
                {CATEGORIES.map((item) => {
                  const Icon = item.icon;
                  const active = category === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCategory(item.id);
                        setFavoritesOnly(false);
                      }}
                      className={`group flex w-full items-center justify-between rounded-2xl px-3 py-3.5 text-right transition ${
                        active
                          ? "bg-[#FBECE5] text-[#E76B36]"
                          : "text-[#77716A] hover:bg-[#FAF8F4]"
                      }`}
                    >
                      <span className="flex items-center gap-3 text-xs font-semibold">
                        <Icon size={18} />
                        {item.label}
                      </span>
                      {active && <ArrowLeft size={15} />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 overflow-hidden rounded-[20px] bg-[#252321] p-4 text-white">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#E76B36]">
                  <Sparkles size={18} />
                </div>
                <div className="text-sm font-black">پیشنهاد حامیکس</div>
                <p className="mt-2 text-[10px] leading-6 text-white/50">
                  طعم‌های محبوب رو امتحان کن و تجربه متفاوتی داشته باش.
                </p>
                <button
                  onClick={() => {
                    setCategory("all");
                    setFavoritesOnly(false);
                  }}
                  className="mt-3 flex items-center gap-2 text-[11px] font-bold text-[#F2A17D]"
                >
                  مشاهده محصولات
                  <ArrowLeft size={14} />
                </button>
              </div>
            </div>
          </aside>

          {/* PRODUCT AREA */}
          <div className="min-w-0">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A69B90]"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="دنبال چه طعمی می‌گردی؟"
                  className="h-[50px] w-full rounded-2xl border border-[#EDE7DF] bg-white pr-11 pl-4 text-xs outline-none transition placeholder:text-[#B8AFA5] focus:border-[#E76B36] focus:ring-4 focus:ring-[#E76B36]/10"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A69B90]"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1 sm:flex-none">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="h-[50px] w-full appearance-none rounded-2xl border border-[#EDE7DF] bg-white py-0 pl-10 pr-4 text-xs font-semibold outline-none focus:border-[#E76B36] sm:w-[175px]"
                  >
                    <option value="popular">محبوب‌ترین‌ها</option>
                    <option value="rating">بالاترین امتیاز</option>
                    <option value="price-low">ارزان‌ترین</option>
                    <option value="price-high">گران‌ترین</option>
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A69B90]"
                  />
                </div>

                <button
                  onClick={() => {
                    setFavoritesOnly(!favoritesOnly);
                    setCategory("all");
                  }}
                  className={`flex h-[50px] items-center gap-2 rounded-2xl border px-4 text-xs font-bold transition ${
                    favoritesOnly
                      ? "border-[#E76B36] bg-[#FBECE5] text-[#E76B36]"
                      : "border-[#EDE7DF] bg-white text-[#77716A]"
                  }`}
                >
                  <Heart size={16} fill={favoritesOnly ? "currentColor" : "none"} />
                  <span className="hidden sm:inline">علاقه‌مندی‌ها</span>
                </button>
              </div>
            </div>

            <div className="mb-5 flex items-center justify-between">
              <div className="text-xs font-bold">
                {favoritesOnly
                  ? "غذاهای مورد علاقه"
                  : CATEGORIES.find((c) => c.id === category)?.label}
                <span className="mr-2 text-[10px] font-medium text-[#A69B90]">
                  ({formatNumber(filteredProducts.length)} محصول)
                </span>
              </div>
              <div className="text-[10px] text-[#A69B90]">
                نمایش بهترین طعم‌ها
              </div>
            </div>

            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, index) => {
                  const quantity =
                    cart.find((item) => item.id === product.id)?.quantity || 0;

                  const isFavorite = favorites.includes(product.id);

                  return (
                    <motion.article
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25, delay: index * 0.025 }}
                      className="product-row group relative flex min-h-[145px] gap-3 rounded-[22px] border border-[#EDE7DF] bg-white p-3 transition hover:border-[#E7C7B8] hover:shadow-[0_12px_35px_rgba(37,35,33,.055)] sm:gap-5 sm:p-4"
                    >
                      <div className="relative h-[115px] w-[112px] shrink-0 overflow-hidden rounded-[17px] bg-[#F2ECE5] sm:h-[135px] sm:w-[155px]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="food-image h-full w-full object-cover"
                        />

                        {product.badge && (
                          <div className="absolute right-2 top-2 rounded-full bg-[#252321]/90 px-2.5 py-1 text-[9px] font-bold text-white backdrop-blur">
                            {product.badge}
                          </div>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="line-clamp-1 text-[13px] font-black sm:text-[15px]">
                              {product.name}
                            </h3>

                            <button
                              onClick={() => toggleFavorite(product.id)}
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                                isFavorite
                                  ? "bg-[#FBE9E0] text-[#E76B36]"
                                  : "bg-[#FAF8F4] text-[#A69B90] hover:text-[#E76B36]"
                              }`}
                              aria-label="افزودن به علاقه‌مندی‌ها"
                            >
                              <Heart
                                size={16}
                                fill={isFavorite ? "currentColor" : "none"}
                              />
                            </button>
                          </div>

                          <p className="mt-2 line-clamp-2 text-[10px] leading-6 text-[#9B938A] sm:max-w-[520px] sm:text-xs">
                            {product.description}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
                          <div>
                            <div className="mb-1 flex items-center gap-3 text-[10px] text-[#A69B90]">
                              <span className="flex items-center gap-1">
                                <Star
                                  size={12}
                                  fill="#E7A34C"
                                  className="text-[#E7A34C]"
                                />
                                {formatNumber(Math.round(product.rating * 10) / 10)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock3 size={12} />
                                {product.time}
                              </span>
                              {product.spicy && (
                                <span className="flex items-center gap-1 text-[#E76B36]">
                                  <Flame size={12} />
                                  تند
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-black text-[#252321] sm:text-base">
                                {formatPrice(product.price)}
                              </span>
                              {product.oldPrice && (
                                <span className="text-[10px] text-[#B7AEA4] line-through">
                                  {formatPrice(product.oldPrice)}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {quantity > 0 ? (
                              <div className="flex h-9 items-center gap-3 rounded-full bg-[#FBECE5] px-2 text-[#E76B36]">
                                <button
                                  onClick={() => changeQuantity(product.id, 1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white"
                                  aria-label="افزایش تعداد"
                                >
                                  <Plus size={14} />
                                </button>
                                <span className="min-w-[16px] text-center text-xs font-black">
                                  {formatNumber(quantity)}
                                </span>
                                <button
                                  onClick={() => changeQuantity(product.id, -1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white"
                                  aria-label="کاهش تعداد"
                                >
                                  {quantity === 1 ? (
                                    <Trash2 size={13} />
                                  ) : (
                                    <Minus size={14} />
                                  )}
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(product.id)}
                                className="flex h-9 items-center gap-2 rounded-full bg-[#252321] px-4 text-[10px] font-bold text-white transition hover:bg-[#E76B36] sm:px-5 sm:text-xs"
                              >
                                <Plus size={15} />
                                افزودن
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>

              {filteredProducts.length === 0 && (
                <div className="rounded-[25px] border border-dashed border-[#DED5CA] bg-white px-5 py-16 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FBECE5] text-[#E76B36]">
                    <Search size={25} />
                  </div>
                  <h3 className="mt-5 text-base font-black">
                    چیزی پیدا نکردیم!
                  </h3>
                  <p className="mt-2 text-xs text-[#9B938A]">
                    عبارت جست‌وجو یا دسته‌بندی رو تغییر بده.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("all");
                      setFavoritesOnly(false);
                    }}
                    className="mt-5 rounded-full bg-[#252321] px-6 py-3 text-xs font-bold text-white"
                  >
                    نمایش همه محصولات
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section
        id="story"
        className="mx-auto max-w-[1440px] scroll-mt-32 px-4 pb-24 sm:px-8 lg:px-12"
      >
        <div className="relative overflow-hidden rounded-[32px] bg-[#252321] px-6 py-14 text-white sm:px-12 lg:px-20 lg:py-20">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#E76B36]/20 blur-[90px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-bold text-[#E9855A]">
                <Sparkles size={16} />
                OUR STORY
              </div>
              <h2 className="text-3xl font-black leading-[1.7] sm:text-4xl">
                ما فقط غذا
                <br />
                <span className="text-[#E9855A]">سرو نمی‌کنیم.</span>
              </h2>
              <p className="mt-5 max-w-[500px] text-xs leading-8 text-white/55 sm:text-sm">
                حامیکس با یک ایده ساده شکل گرفت؛ اینکه هر وعده غذا
                می‌تواند فراتر از رفع گرسنگی باشد. ما به کیفیت مواد
                اولیه، طعم واقعی و تجربه‌ای که برای مشتری می‌سازیم
                اهمیت می‌دهیم.
              </p>
              <button
                onClick={scrollToMenu}
                className="mt-7 flex items-center gap-3 rounded-full bg-[#E76B36] px-6 py-3.5 text-xs font-bold transition hover:bg-[#F07D4A]"
              >
                کشف طعم‌های حامیکس
                <ArrowLeft size={16} />
              </button>
            </div>

            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="aspect-[4/3] overflow-hidden rounded-[26px] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=85"
                  alt="فضای رستوران"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 rounded-2xl border border-white/10 bg-[#35312D] p-4 shadow-xl sm:-right-6">
                <div className="flex items-center gap-2 text-[#E9855A]">
                  <Star size={16} fill="currentColor" />
                  <span className="text-xs font-black">HAMIX QUALITY</span>
                </div>
                <p className="mt-2 text-[10px] text-white/55">
                  کیفیت در هر جزئیات
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="border-t border-[#EDE7DF] bg-white px-4 pb-8 pt-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1350px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E76B36] text-white">
                <Utensils size={22} />
              </div>
              <div className="text-2xl font-black tracking-tight">
                hamix<span className="text-[#E76B36]">.</span>
              </div>
            </div>
            <p className="mt-5 max-w-[350px] text-xs leading-8 text-[#9B938A]">
              حامیکس جایی برای کشف طعم‌های تازه و تجربه یک سفارش
              متفاوت. خوشمزه‌تر از چیزی که انتظارش رو داری.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-black">دسترسی سریع</h3>
            <div className="space-y-3 text-xs text-[#8F877E]">
              <a href="#home" className="block hover:text-[#E76B36]">خانه</a>
              <a href="#menu" className="block hover:text-[#E76B36]">منوی غذا</a>
              <a href="#story" className="block hover:text-[#E76B36]">درباره حامیکس</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-black">ارتباط با ما</h3>
            <div className="space-y-4 text-xs text-[#8F877E]">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[#E76B36]" />
                آدرس شعبه حامیکس
              </div>
              <div className="flex items-center gap-2">
                <Clock3 size={16} className="text-[#E76B36]" />
                همه روزه، ۱۲ تا ۲۳
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1350px] flex-col items-center justify-between gap-3 border-t border-[#EDE7DF] pt-7 text-center text-[10px] text-[#A69B90] sm:flex-row">
          <span>© تمامی حقوق برای Hamix محفوظ است.</span>
          <span>
            Made with <span className="text-[#E76B36]">♥</span> for food lovers
          </span>
        </div>
      </footer>

      {/* CART OVERLAY */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-[3px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed bottom-0 right-0 top-0 z-[90] flex w-full max-w-[450px] flex-col bg-[#FAF8F4] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#EDE7DF] bg-white px-5 py-5">
                <div>
                  <h2 className="text-lg font-black">سبد خرید من</h2>
                  <p className="mt-1 text-[10px] text-[#9B938A]">
                    {formatNumber(cartCount)} محصول در سبد خرید
                  </p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F0E9] transition hover:bg-[#FBE9E0] hover:text-[#E76B36]"
                  aria-label="بستن سبد"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                {subtotal > 0 && (
                  <div className="mb-6 rounded-2xl bg-white p-4">
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <span className="font-bold">
                        {subtotal >= FREE_DELIVERY_LIMIT
                          ? "ارسال رایگان شد!"
                          : "تا ارسال رایگان"}
                      </span>
                      <Truck size={18} className="text-[#E76B36]" />
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#F0EAE2]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${freeDeliveryProgress}%` }}
                        className="h-full rounded-full bg-[#E76B36]"
                      />
                    </div>
                    <p className="mt-2 text-[10px] text-[#9B938A]">
                      {subtotal >= FREE_DELIVERY_LIMIT
                        ? "هزینه ارسال برای شما رایگان است."
                        : `فقط ${formatPrice(FREE_DELIVERY_LIMIT - subtotal)} خرید بیشتر تا ارسال رایگان`}
                    </p>
                  </div>
                )}

                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center pb-16 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-[30px] bg-[#FBECE5] text-[#E76B36]">
                      <ShoppingBag size={38} />
                    </div>
                    <h3 className="mt-6 text-lg font-black">
                      سبد خریدت خالیه!
                    </h3>
                    <p className="mt-2 text-xs text-[#9B938A]">
                      وقتشه یک طعم خوشمزه انتخاب کنی.
                    </p>
                    <button
                      onClick={() => {
                        setCartOpen(false);
                        scrollToMenu();
                      }}
                      className="mt-6 rounded-full bg-[#252321] px-7 py-3.5 text-xs font-bold text-white"
                    >
                      رفتن به منو
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => {
                      const product = PRODUCTS.find(
                        (p) => p.id === item.id
                      );

                      if (!product) return null;

                      return (
                        <div
                          key={item.id}
                          className="flex gap-3 rounded-2xl border border-[#EDE7DF] bg-white p-3"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-[78px] w-[78px] rounded-xl object-cover"
                          />

                          <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="line-clamp-1 text-xs font-black">
                                {product.name}
                              </h3>
                              <button
                                onClick={() =>
                                  setCart((current) =>
                                    current.filter((x) => x.id !== item.id)
                                  )
                                }
                                className="text-[#B7AEA4] transition hover:text-red-500"
                                aria-label="حذف محصول"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-black">
                                {formatPrice(product.price * item.quantity)}
                              </span>

                              <div className="flex h-8 items-center gap-2 rounded-full bg-[#FBECE5] px-2 text-[#E76B36]">
                                <button
                                  onClick={() => changeQuantity(item.id, 1)}
                                  aria-label="افزایش تعداد"
                                >
                                  <Plus size={13} />
                                </button>
                                <span className="text-[11px] font-black">
                                  {formatNumber(item.quantity)}
                                </span>
                                <button
                                  onClick={() =>
                                    changeQuantity(item.id, -1)
                                  }
                                  aria-label="کاهش تعداد"
                                >
                                  <Minus size={13} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-[#EDE7DF] bg-white p-5">
                  <div className="mb-4 space-y-3">
                    <div className="flex justify-between text-xs text-[#8F877E]">
                      <span>جمع سفارش</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#8F877E]">
                      <span>هزینه ارسال</span>
                      <span className={deliveryFee === 0 ? "font-bold text-[#3D9A70]" : ""}>
                        {deliveryFee === 0 ? "رایگان" : formatPrice(deliveryFee)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-dashed border-[#EDE7DF] pt-3 text-sm font-black">
                      <span>مبلغ نهایی</span>
                      <span className="text-[#E76B36]">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  {orderDone && (
                    <div className="mb-3 flex items-center gap-2 rounded-xl bg-[#EAF6EF] p-3 text-xs font-semibold text-[#31875D]">
                      <Check size={17} />
                      سفارش آماده ثبت است؛ برای ثبت واقعی به درگاه پرداخت و بک‌اند نیاز داریم.
                      <button
                        onClick={() => setOrderDone(false)}
                        className="mr-auto"
                        aria-label="بستن پیام"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )}

                  <button
                    onClick={handleCheckout}
                    className="flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#E76B36] text-sm font-bold text-white shadow-lg shadow-[#E76B36]/20 transition hover:bg-[#D85D2C]"
                  >
                    ادامه و ثبت سفارش
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    onClick={clearCart}
                    className="mt-3 w-full text-center text-[10px] font-semibold text-[#A69B90] hover:text-red-500"
                  >
                    خالی کردن سبد خرید
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 z-[120] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-[#252321] px-5 py-3.5 text-xs font-semibold text-white shadow-2xl"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E76B36]">
              <Check size={14} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACK TO TOP */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="fixed bottom-6 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE7DF] bg-white text-[#252321] shadow-xl transition hover:bg-[#E76B36] hover:text-white"
            aria-label="بازگشت به بالا"
          >
            <ArrowUp size={19} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}
