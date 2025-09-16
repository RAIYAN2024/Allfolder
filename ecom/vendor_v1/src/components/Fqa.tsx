"use client";
import {
  BadgePercent,
  Blocks,
  Bot,
  ChartPie,
  Clock8,
  Film,
  MessageCircle,
  Settings2,
  Users,
} from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLocale } from "next-intl";
const features = [
  {
    icon: BadgePercent,
    title: { en: "0% Commission", bn: "০% কমিশন" },
    description: {
      en: "0% Platform commission fee for 30 Days",
      bn: "০% কমিশন প্রথম ৯০ দিনে",
    },
  },

  {
    icon: Users,
    title: { en: "Dedicated Support & Training", bn: "সাপোর্ট & ট্রেনিং" },
    description: {
      en: "Incubation specialist support for 90 days",
      bn: "ইনকিউবেশন স্পেশালিস্টের থেকে ৯০ দিনের সাপোর্ট",
    },
  },
  {
    icon: Clock8,
    title: { en: "Timely Payments", bn: "সময়মতো পেমেন্ট" },
    description: {
      en: "Weekly payment cycles",
      bn: "সময়মতো সাপ্তাহিক পেমেন্ট সাইকেল",
    },
  },
];

const Fqa = () => {
  const locale = useLocale();
  return (
    <>
      <div className="flex items-center justify-center py-36 ">
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-center">
            {locale === "en-BD"
              ? "New Vendor Benifits"
              : "নতুন বিক্রেতার সুবিধা"}
          </h2>
          <div className="mt-10 sm:mt-16 h-[181px] grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-screen-lg  mx-auto px-6">
            {features.map((feature) => (
              <div
                key={feature.title[locale.split("-")[0] as "en" | "bn"]}
                className="flex flex-col bg-white  rounded-xl py-6 px-5"
              >
                <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                  <feature.icon className="h-6 w-6" />
                </div>
                <span className="text-lg font-semibold">
                  {feature.title[locale.split("-")[0] as "en" | "bn"]}
                </span>
                <p className="mt-1 text-foreground/80 text-[15px]">
                  {feature.description[locale.split("-")[0] as "en" | "bn"]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Fqa;
