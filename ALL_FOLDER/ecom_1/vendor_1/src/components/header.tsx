"use client";
import { useLocale } from "next-intl";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { setLocale } from "@/server/setLocale";
const Header = () => {
  const [open, setOpen] = useState<boolean>(false);
  const langRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef && !langRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  const handleLocale = (lang: string) => {
    setLocale(lang);
    setOpen(false);
  };
  return (
    <>
      <header className="sticky top-0 h-[64px] bg-white border-b">
        <div className="flex items-center justify-between px-4 py-4 sm:px-8 md:px-16 lg:px-24 2xl:px-56">
          <h1 className="font-bold font-sans text-xl">Vendor Center</h1>
          <div className="relative" ref={langRef}>
            <div
              className="flex items-center gap-0.5 cursor-pointer select-none"
              onClick={() => setOpen(!open)}
            >
              <span className="font-sans text-sm font-medium">
                {locale === "en-BD" ? "English" : "Bengali"}
              </span>
              <ChevronDown size={18} />
            </div>
            <div
              className={clsx(
                "absolute border w-26 bg-white rounded-md duration-200  -mx-10!",
                {
                  "opacity-100 fade-in-95 translate-y-2": open,
                  "opacity-0 fade-out-95 -translate-y-2 pointer-events-none":
                    !open,
                }
              )}
            >
              <ul className="py-1">
                <li
                  onClick={() => handleLocale("en-BD")}
                  title="English"
                  className={clsx(
                    "p-1 hover:bg-slate-100 cursor-pointer text-sm px-2",
                    { "bg-slate-100": locale === "en-BD" }
                  )}
                >
                  English
                </li>
                <li
                  onClick={() => handleLocale("bn-BD")}
                  title="বাংলা"
                  className={clsx(
                    "p-1 hover:bg-slate-100 cursor-pointer text-sm px-2",
                    { "bg-slate-100": locale === "bn-BD" }
                  )}
                >
                  বাংলা
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
