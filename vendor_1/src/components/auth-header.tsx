"use client";

import { SetLocale } from "@/lang/setLocale";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

export default function AuthHeader() {
  const locale = useLocale();
  const [Open, setOpen] = useState(false);
  const LocaleRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (LocaleRef.current && !LocaleRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
    };
  }, []);

  const handleLocale = (locale: string) => {
    SetLocale(locale);
    setOpen(false);
  };
  return (
    <div className="flex items-center justify-between bg-white h-[64px] p-8">
      <h1 className="text-2xl font-bold">
        {locale === "en-BD" ? "Vendor Center" : "ভেন্ডর সেন্টার"}
      </h1>
      <div className="relative" ref={LocaleRef}>
        <div
          className="flex items-center cursor-pointer select-none"
          onClick={() => setOpen(!Open)}
        >
          <span className="text-sm/3.5 font-sans">
            {locale === "en-BD" ? "English" : "Bengali"}
          </span>
          <ChevronDown size={17} />
        </div>
        <div
          className={clsx(
            "absolute -right-1 duration-150",
            Open
              ? "visible opacity-100 translate-y-2"
              : "invisible opacity-0 pointer-events-none  -translate-y-2"
          )}
        >
          <div className="bg-white rounded-md shadow-md border w-25">
            <ul className="py-1">
              <li
                className="px-2 hover:bg-gray-100 p-1.5 cursor-pointer text-sm"
                onClick={() => handleLocale("en-BD")}
              >
                English
              </li>
              <li
                className="px-2 hover:bg-gray-100 p-1.5 cursor-pointer text-sm"
                onClick={() => handleLocale("bn-BD")}
              >
                Bengali
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
