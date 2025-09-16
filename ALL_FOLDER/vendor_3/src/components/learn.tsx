import { ChartPie, Film, MessageCircle } from "lucide-react";
import { MdSupportAgent, MdOutlinePayments } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import React from "react";
import { useLocale } from "next-intl";
import { IconType } from "react-icons/lib";
type Locale = "en-BD" | "bn-BD";

interface Feature {
  icon: IconType;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}
const features: Feature[] = [
  {
    icon: MdOutlinePayments,
    title: {
      "bn-BD": "দ্রুত পেমেন্ট পরিষেবা",
      "en-BD": "Fast Payment Services",
    },
    description: {
      "bn-BD":
        "আমরা ব্যাংক বা মোবাইল ব্যাংকিংয়ের মতো একাধিক অর্থপ্রদানের পদ্ধতি সরবরাহ করি",
      "en-BD":
        "We offer multiple payment methods like bank and mobile banking.",
    },
  },
  {
    icon: MdSupportAgent,
    title: {
      "bn-BD": "সাপোর্ট ও প্রশিক্ষণ",
      "en-BD": "Support & Training",
    },
    description: {
      "bn-BD":
        "আমরা আপনাকে সফল হতে সহায়তা করার জন্য লাইভ সাপোর্ট ও প্রশিক্ষণ দিই।",
      "en-BD": "We provide live support and training to help you succeed.",
    },
  },
  {
    icon: TbTruckDelivery,
    title: {
      "bn-BD": "দ্রুত ডেলিভারি",
      "en-BD": "Fast Delivery",
    },
    description: {
      "bn-BD": "স্টিডিফাস্ট কুরিয়ার এর মার্ধমে দ্রুত ডেলিভারি সুবিধা",
      "en-BD": "Fast delivery service through SteadFast Courier.",
    },
  },
  {
    icon: Film,
    title: {
      "bn-BD": "মিডিয়া ইন্টিগ্রেশন",
      "en-BD": "Media Integrations",
    },
    description: {
      "bn-BD":
        "Spotify, Instagram অথবা আপনার নিজস্ব মিডিয়া লাইব্রেরি সংযোগ করুন।",
      "en-BD": "Connect with Spotify, Instagram, or your own media library.",
    },
  },
  {
    icon: ChartPie,
    title: {
      "bn-BD": "উন্নত অ্যানালিটিক্স",
      "en-BD": "Advanced Analytics",
    },
    description: {
      "bn-BD":
        "ইউজার এক্টিভিটি ও এনগেজমেন্ট ট্র্যাক করুন সহজ রিপোর্টের মাধ্যমে।",
      "en-BD": "Track user activity and engagement with simple reports.",
    },
  },
  {
    icon: MessageCircle,
    title: {
      "bn-BD": "সহজ সমন্বয়",
      "en-BD": "Seamless Collaboration",
    },
    description: {
      "bn-BD": "ডকুমেন্টে মন্তব্য, ট্যাগ এবং টাস্ক অ্যাসাইন করুন সরাসরি।",
      "en-BD": "Comment, tag, and assign tasks directly within your documents.",
    },
  },
];
const heading: Record<"en-BD" | "bn-BD", string> = {
  "bn-BD": "কেন আপনার এলাইট বেছে নেওয়া উচিত ?",
  "en-BD": "Why you should choose Elight?",
};

const Features01Page = () => {
  const rawLocale = useLocale(); // string
  const locale = (
    ["en-BD", "bn-BD"].includes(rawLocale) ? rawLocale : "en-BD"
  ) as "en-BD" | "bn-BD";

  return (
    <div className="py-70">
      <div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-center">
          {heading[locale]}
        </h2>
        <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6  mx-auto">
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
              <p className="mt-1  text-sm text-muted-foreground">
                {feature.description[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features01Page;
