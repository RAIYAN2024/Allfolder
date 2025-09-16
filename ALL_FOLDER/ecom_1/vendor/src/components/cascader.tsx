"use client";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function CategoryCascader() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="relative mb-20">
        <div className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <ChevronDown
            className={clsx(
              "absolute top-1/2 right-2 -translate-y-1/2 text-gray-500 duration-150",
              { "rotate-180": isOpen }
            )}
            size={18}
          />

          <div className="py-1 w-full rounded-md border p-2 pr-8">
            <input
              placeholder="অনুগ্রহ করে বিভাগ নির্বাচন করুন বা কীওয়ার্ড দিয়ে অনুসন্ধান করুন"
              readOnly
              className="cursor-pointer w-full focus:outline-none"
            />
          </div>
        </div>

        <div
          className={clsx(
            "absolute duration-300 bg-white border rounded-md shadow w-full z-50 h-[360px]",
            {
              "opacity-100 translate-y-2": isOpen,
              "opacity-0 -translate-y-2 pointer-events-none": !isOpen,
            }
          )}
        >
          <div className="p-4">
            <input className="border max-w-96 w-full py-1 px-2 rounded-md focus:border-blue-200" />
          </div>
        </div>
      </div>
    </>
  );
}
