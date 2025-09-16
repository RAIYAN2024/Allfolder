import { SetLocale } from "@/lang/setLocale";
import clsx from "clsx";
import { Check, ChevronDown } from "lucide-react";
import { useLocale } from "next-intl";
import React, { useState, useEffect, useRef } from "react";
const AuthHeader = () => {
  const locale = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const LocaleRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handeleOutSide = (e: MouseEvent) => {
      if (LocaleRef && !LocaleRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", handeleOutSide);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousedown", handeleOutSide);
    };
  }, []);

  const handleLocale = (locale: string) => {
    SetLocale(locale);
    setOpen(false);
  };
  return (
    <header
      className={`
      sticky top-0 w-full z-50 transition-all duration-300
  
      ${
        isScrolled
          ? "bg-white/80 backdrop-blur-sm py-4 shadow-xs border-b"
          : "bg-white/90 backdrop-blur-sm py-4"
      }
      
    `}
    >
      <div className="flex items-center justify-between p-1 xl:px-10 px-4">
        <div className="logo">
          <span className="text-xl font-bold font-sans">
            {locale === "en-BD" ? "Vendor Center" : "বিক্রেতা কেন্দ্র"}
          </span>
        </div>
        <div className="locale relative select-none" ref={LocaleRef}>
          <div
            className="flex items-center cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <span className="text-sm font-semibold">
              {locale === "en-BD" ? "English" : "Bengali"}
            </span>
            <ChevronDown size={18} />
          </div>
          <div
            className={clsx(
              "absolute duration-200 bg-white w-26 border right-0 rounded-md shadow-md",
              {
                "translate-y-3 opacity-100 visible": open,
                "-translate-y-3 opacity-0 invisible pointer-events-none": !open,
              }
            )}
          >
            <ul className="py-1">
              <li
                className={clsx(
                  "p-1.5 hover:bg-accent cursor-pointer text-sm flex items-center justify-between",
                  {
                    "bg-accent text-violet-600": locale === "en-BD",
                  }
                )}
                title="English"
                onClick={() => handleLocale("en-BD")}
              >
                <span>English</span>
                <Check
                  size={16}
                  className={locale === "en-BD" ? "" : "hidden"}
                />
              </li>
              <li
                className={clsx(
                  "p-1.5 hover:bg-accent cursor-pointer text-sm flex items-center justify-between",
                  {
                    "bg-accent text-violet-600": locale === "bn-BD",
                  }
                )}
                title="Bengali"
                onClick={() => handleLocale("bn-BD")}
              >
                <span>Bengali</span>
                <Check
                  size={16}
                  className={locale === "bn-BD" ? "" : "hidden"}
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AuthHeader;
