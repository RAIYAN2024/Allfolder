"use client";
import clsx from "clsx";
import { ChevronDown, User } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
const StickyHeader = () => {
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
    setOpen(false);
  };
  return (
    <header
      className={`
      sticky top-0 w-full z-50 transition-all duration-300
  
      ${
        isScrolled
          ? "bg-white/50 backdrop-blur-md py-4 "
          : "bg-white/90 backdrop-blur-sm py-4"
      }
      
    `}
    >
      <div className="flex items-center justify-between p-1 xl:px-36 px-4">
        <div className="logo">
          <span className="text-xl font-bold font-sans">ZBAC-👋</span>
        </div>
        <div className="locale relative select-none" ref={LocaleRef}>
          <div
            className="flex items-center cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <span className="text-sm font-semibold"></span>
            <User />
          </div>
          <div
            className={clsx(
              "absolute duration-200 bg-white w-26 border right-0 rounded-md shadow-md",
              {
                "translate-y-3 opacity-100 visible": open,
                "-translate-y-3 opacity-0 invisible": !open,
              }
            )}
          >
            <ul className="py-1">
              <li
                className="p-1 hover:bg-slate-100 cursor-pointer"
                title="English"
                onClick={() => handleLocale("en-BD")}
              >
                English
              </li>
              <li
                className="p-1 hover:bg-slate-100 cursor-pointer"
                title="Bengali"
                onClick={() => handleLocale("bn-BD")}
              >
                Bengali
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default StickyHeader;
