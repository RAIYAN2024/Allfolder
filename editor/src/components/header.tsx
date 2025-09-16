"use client";
import clsx from "clsx";
import { Search, ShoppingCart, User } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { useState } from "react";
export default function Header() {
  const [showSearch, setShowSearch] = useState(false);
  const [text, setText] = useState("");
  return (
    <header className="bg-white px-4 py-3 sticky top-0 z-50 border-b">
      <div className="max-w-[900px] mx-auto flex items-center gap-6">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <h1 className="text-2xl font-bold">Elight</h1>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Form action={"/search"}>
              <input
                onFocus={() => setShowSearch(true)}
                onBlur={() => setShowSearch(false)}
                onChange={(e) => setText(e.target.value)}
                value={text}
                type="text"
                placeholder="Search in Elight"
                className="w-full px-4 py-1.5 pr-12 rounded-sm border focus:outline-none focus:ring-2 focus:ring-white/20 text-gray-700 placeholder-gray-500"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                <Search className="h-5 w-5" />
              </button>
            </Form>

            <div
              className={clsx(
                "absolute w-full border border-gray-300 bg-white z-50 rounded-sm mt-0.5",
                {
                  block: showSearch,
                  hidden: !showSearch,
                }
              )}
            >
              <ul>
                <li>
                  <Link href="/search">
                    <div className="flex items-center gap-2 px-4 py-2 hover:text-rose-400">
                      <Search className="h-5 w-5" />
                      <span>Search in Elight</span>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link href="/search">
                    <div className="flex items-center gap-2 px-4 py-2 hover:text-rose-400">
                      <Search className="h-5 w-5" />
                      <span>Laptop</span>
                    </div>
                  </Link>
                </li>
                <li>
                  <Link href="/search">
                    <div className="flex items-center gap-2 px-4 py-2 hover:text-rose-400">
                      <Search className="h-5 w-5" />
                      <span>Desktop</span>
                    </div>
                  </Link>
                </li>
                {text && (
                  <li>
                    <Link href="/search">
                      <div className="flex items-center gap-2 px-4 py-2 hover:text-rose-400">
                        <Search className="h-5 w-5" />
                        <span>{text}</span>
                      </div>
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Cart Icon */}
        <div className="flex-shrink-0 md:visible invisible">
          <button>
            <ShoppingCart className="h-6 w-6" />
          </button>
        </div>
        {/* Cart Icon */}
        <div className="flex-shrink-0 md:visible invisible">
          <button>
            <User className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
