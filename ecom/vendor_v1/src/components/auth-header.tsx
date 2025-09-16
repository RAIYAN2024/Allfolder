"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { useLocale } from "next-intl";
import { setLocale } from "@/lang/setLocale";
import { useRouter } from "next/navigation";
export default function AuthHeader() {
  const [open, setOpen] = useState<boolean>(false);
  const LocalRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const router = useRouter();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    const handleOutside = (e: MouseEvent) => {
      if (LocalRef && !LocalRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLocale = (locale: string) => {
    setOpen(false);
    setLocale(locale);
    router.refresh();
  };
  return (
    <>
      <header
        className={clsx(
          "sticky top-0 h-16 select-none z-50 transition-all duration-300",
          {
            "bg-white/60 backdrop-blur-md ": scrolled,
            "bg-white/90 backdrop-blur-md": !scrolled,
          }
        )}
      >
        <div className="container mx-auto p-4">
          <div className="flex justify-between items-center">
            <div className="logo">
              <span className="font-extrabold text-2xl">
                {/* Vendor Center */}
                {locale === "en-BD" ? "Vendor Center" : "ভেন্ডর সেন্টার"}
              </span>
            </div>

            <div className="locale_dropdown relative" ref={LocalRef}>
              <div
                className="toggle flex items-center cursor-pointer text-center"
                onClick={() => setOpen(!open)}
              >
                <span className="text-sm text-[#4f5669]">
                  {locale === "en-BD" ? "English" : "Bengali"}
                </span>
                <ChevronDown size={18} />
              </div>

              <div
                className={clsx(
                  "duration-200 absolute bg-white w-25 right-1 border rounded-md drop-shadow-2xl",
                  {
                    "opacity-100 translate-y-2": open,
                    "opacity-0 -translate-y-2 pointer-events-none": !open,
                  }
                )}
              >
                <ul className="py-1">
                  <li
                    className={clsx(
                      "text-sm p-1.5 hover:bg-gray-100 cursor-pointer flex justify-between items-center",
                      { "bg-gray-100": locale === "en-BD" }
                    )}
                    title="English"
                    onClick={() => handleLocale("en-BD")}
                  >
                    English
                    <Check
                      size={15}
                      className={locale === "en-BD" ? "" : "hidden"}
                    />
                  </li>
                  <li
                    className={clsx(
                      "text-sm p-1.5 hover:bg-gray-100 cursor-pointer flex justify-between items-center",
                      { "bg-gray-100": locale === "bn-BD" }
                    )}
                    title="Bengali"
                    onClick={() => handleLocale("bn-BD")}
                  >
                    Bengali
                    <Check
                      size={15}
                      className={locale === "bn-BD" ? "" : "hidden"}
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
