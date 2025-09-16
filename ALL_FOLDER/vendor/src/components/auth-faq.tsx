import { ChartPie, Film, MessageCircle } from "lucide-react";
import { MdSupportAgent, MdOutlinePayments } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import React from "react";
import { useLocale } from "next-intl";
import { IconType } from "react-icons/lib";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

type Locale = "en" | "bn";

interface Feature {
  icon: IconType;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

const features: Feature[] = [
  {
    icon: MdOutlinePayments,
    title: {
      bn: "দ্রুত পেমেন্ট পরিষেবা",
      en: "Fast Payment Services",
    },
    description: {
      bn: "আমরা ব্যাংক বা মোবাইল ব্যাংকিংয়ের মতো একাধিক অর্থপ্রদানের পদ্ধতি সরবরাহ করি",
      en: "We offer multiple payment methods like bank and mobile banking.",
    },
  },
  {
    icon: MdSupportAgent,
    title: {
      bn: "সাপোর্ট ও প্রশিক্ষণ",
      en: "Support & Training",
    },
    description: {
      bn: "আমরা আপনাকে সফল হতে সহায়তা করার জন্য লাইভ সাপোর্ট ও প্রশিক্ষণ দিই।",
      en: "We provide live support and training to help you succeed.",
    },
  },
  {
    icon: TbTruckDelivery,
    title: {
      bn: "দ্রুত ডেলিভারি",
      en: "Fast Delivery",
    },
    description: {
      bn: "স্টিডিফাস্ট কুরিয়ার এর মার্ধমে দ্রুত ডেলিভারি সুবিধা",
      en: "Fast delivery service through SteadFast Courier.",
    },
  },
  {
    icon: Film,
    title: {
      bn: "মিডিয়া ইন্টিগ্রেশন",
      en: "Media Integrations",
    },
    description: {
      bn: "Spotify, Instagram অথবা আপনার নিজস্ব মিডিয়া লাইব্রেরি সংযোগ করুন।",
      en: "Connect with Spotify, Instagram, or your own media library.",
    },
  },
  {
    icon: ChartPie,
    title: {
      bn: "উন্নত অ্যানালিটিক্স",
      en: "Advanced Analytics",
    },
    description: {
      bn: "ইউজার এক্টিভিটি ও এনগেজমেন্ট ট্র্যাক করুন সহজ রিপোর্টের মাধ্যমে।",
      en: "Track user activity and engagement with simple reports.",
    },
  },
  {
    icon: MessageCircle,
    title: {
      bn: "সহজ সমন্বয়",
      en: "Seamless Collaboration",
    },
    description: {
      bn: "ডকুমেন্টে মন্তব্য, ট্যাগ এবং টাস্ক অ্যাসাইন করুন সরাসরি।",
      en: "Comment, tag, and assign tasks directly within your documents.",
    },
  },
];
const Selling = [
  {
    title: { en: "1. Sign up with a email", bn: "1. ইমেইল দিয়ে সাইন-আপ করুন" },
    description: {
      en: "If you have an existing vendor center account, you can log in directly to elight vendor center to continue with onboarding. ",
      bn: "আপনার যদি ভেন্ডর সেন্টার অ্যাকাউন্ট থেকে থাকে, তাহলে আপনি সরাসরি এলাইট ভেন্ডর সেন্টারে লগইন করে অনবোর্ডিং প্রক্রিয়া চালিয়ে যেতে পারবেন।",
    },
  },
  {
    title: { en: "2. Fill in address details", bn: "2. ঠিকানা সাবমিট করুন" },
    description: {
      en: "Fill in your contact email to receive important updates from us. Ensure pickup and return warehouse addresses are keyed in accurately for a smooth delivery process.",
      bn: "গুরুত্বপূর্ণ আপডেট পেতে আপনার ইমেইলটি সঠিকভাবে প্রদান করুন। স্বাভাবিক ডেলিভারির জন্য পিকআপ এবং রিটার্ন ওয়্যারহাউজের ঠিকানাগুলো সঠিকভাবে ইনপুট দিন।",
    },
  },

  {
    title: {
      en: "3. Submit ID and Bank Account details",
      bn: "3. আইডি এবং ব্যাংক একাউন্ট ডিটেইলস দিন",
    },
    description: {
      en: "For account verification, the following documents are required. Individual Sellers - Identity Card and Bank document Corporate Sellers - Business Registration and Bank document Note: Marketplace sellers can now use SingPass to verify their account quicker without identity card/ Business registration document. Bank document is still required.",
      bn: "অ্যাকাউন্ট ভেরিফিকেশনের জন্য নিম্নলিখিত ডকুমেন্টগুলো প্রয়োজন: - ইনডিভিজুয়াল সেলার: জাতীয় পরিচয়পত্র এবং ব্যাংক ডকুমেন্ট - কর্পোরেট সেলার: বিজনেস রেজিস্ট্রেশন এবং ব্যাংক ডকুমেন্ট নোট: মার্কেটপ্লেস সেলাররা এখন SingPass ব্যবহার করে আরও দ্রুত অ্যাকাউন্ট ভেরিফাই করতে পারবেন — এতে পরিচয়পত্র বা বিজনেস রেজিস্ট্রেশন প্রয়োজন হবে না। তবে ব্যাংক ডকুমেন্ট আবশ্যক।",
    },
  },

  {
    title: {
      en: "4. Upload products and get orders!",
      bn: "4. প্রোডাক্ট আপলোড করুন এবং অর্ডার পান",
    },
    description: {
      en: "Highly recommend for you to upload at least 10 products to sell! The more assortment you have, the better it will be for customer's shopping experience!",
      bn: "আমরা আপনাকে অন্তত ১০টি পণ্য আপলোড করার জন্য অনুরোধ করছি! আপনার পণ্যের ভ্যারাইটি যত বেশি হবে, কাস্টমারের শপিং এক্সপেরিয়েন্স ততই ভালো হবে!",
    },
  },
];
const heading_1: Record<Locale, string> = {
  bn: "কেন আপনার এলাইট বেছে নেওয়া উচিত ?",
  en: "Why you should choose Elight?",
};

const heading_2: Record<Locale, string> = {
  bn: "সেল শুরু করার প্রতিটি পদক্ষেপ",
  en: "Steps to Start Selling",
};

const Faq = () => {
  const rawLocale = useLocale();
  const locale = rawLocale.split("-")[0] as Locale;
  return (
    <div className="py-50">
      <div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-center">
          {heading_1[locale]}
        </h2>
        <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title[locale]}
              className="flex flex-col rounded-xl py-6 px-5 bg-white"
            >
              <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <feature.icon className="h-6 w-6" />
              </div>
              <span className="text-lg font-semibold">
                {feature.title[locale]}
              </span>
              <p className="mt-1 text-sm text-muted-foreground">
                {feature.description[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="py-40">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-center">
          {heading_2[locale]}
        </h2>
        <div className="mt-30">
          {Selling.map((item, i) => (
            <Accordion
              type="single"
              collapsible
              key={i}
              className="w-full! bg-white p-4 mb-5 rounded-md"
            >
              <AccordionItem value={item.title[locale]}>
                <AccordionTrigger className="text-[22px] font-bold cursor-pointer ">
                  {item.title[locale]}
                </AccordionTrigger>
                <AccordionContent>
                  <span className="font-sans">{item.description[locale]}</span>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;
