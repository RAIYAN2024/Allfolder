"use client";
import React, { useState, useEffect } from "react";
import { FaRegKeyboard } from "react-icons/fa"; // typing icon

const TypingSearchBar: React.FC = () => {
  const placeholders: string[] = [
    "Search for shoes...",
    "Search for smartphones...",
    "Search for laptops...",
    "Search for watches...",
  ];

  const [placeholderText, setPlaceholderText] = useState<string>("");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [typing, setTyping] = useState<boolean>(true); // for icon animation

  useEffect(() => {
    const current = placeholders[currentIndex];
    const speed = deleting ? 50 : 120;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIndex < current.length) {
          setPlaceholderText((prev) => prev + current.charAt(charIndex));
          setCharIndex((prev) => prev + 1);
        } else {
          setDeleting(true);
          setTyping(false); // stop icon when fully typed
        }
      } else {
        if (charIndex > 0) {
          setPlaceholderText((prev) => prev.slice(0, -1));
          setCharIndex((prev) => prev - 1);
        } else {
          setDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % placeholders.length);
          setTyping(true); // restart icon when typing starts
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, currentIndex, placeholders]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="relative w-96">
        <input
          type="text"
          placeholder={placeholderText}
          className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {typing && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex space-x-1">
            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-100"></span>
            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-200"></span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypingSearchBar;
