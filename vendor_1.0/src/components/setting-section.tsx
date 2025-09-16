import { useLocale } from "next-intl";
import {
  BotMessageSquare,
  CreditCard,
  FileUser,
  Megaphone,
  MessageCircleMore,
  Settings2,
  Tag,
  User,
} from "lucide-react";
import clsx from "clsx";
import { Card, CardContent } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import Link from "next/link";
const section = [
  {
    title: { "en-BD": "Business Information", "bn-BD": "ব্যবসার তথ্য" },
    gridClass:
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-4 gap-4",

    items: [
      {
        icon: User,
        title: { "en-BD": "Vendor Profile", "bn-BD": "বিক্রেতা প্রোফাইল" },
        desc: {
          "en-BD": "Manage Vendor Profile",
          "bn-BD": "বিক্রেতা প্রোফাইল পরিচালনা করুন",
        },
        path: "/apps/setting/vendor",
        bg: "bg-[#e4eefb]",
        color: "text-blue-600",
      },

      {
        icon: FileUser,
        title: { "en-BD": "Business Information", "bn-BD": "ব্যবসার তথ্য" },
        desc: {
          "en-BD": "Your identity info",
          "bn-BD": "আপনার পরিচয় তথ্য",
        },
        path: "/apps/setting/business",
        bg: "bg-[#e4eefb]",
        color: "text-blue-600",
      },

      {
        icon: Settings2,
        title: { "en-BD": "Account setting", "bn-BD": "অ্যাকাউন্ট সেটিং" },
        desc: {
          "en-BD": "Manage Login Account",
          "bn-BD": "লগইন অ্যাকাউন্ট পরিচালনা করুন",
        },
        path: "/apps/setting/account",
        bg: "bg-[#e4eefb]",
        color: "text-blue-600",
      },
    ],
  },

  {
    title: { "en-BD": "Finance", "bn-BD": "অর্থব্যবস্থা" },
    gridClass:
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-4 gap-4",
    items: [
      {
        icon: CreditCard,
        title: { "en-BD": "Bank Account", "bn-BD": "ব্যাংক অ্যাকাউন্ট" },
        desc: {
          "en-BD": "Manage Bank",
          "bn-BD": "ব্যাংক পরিচালনা করুন",
        },
        path: "/apps/setting/bank",
        bg: "bg-[#FBE4E4]",
        color: "text-red-600",
      },

      {
        icon: FileUser,
        title: { "en-BD": "Comission", "bn-BD": "কমিশন" },
        desc: {
          "en-BD": "Your identity info",
          "bn-BD": "কমিশন পরিচালনা করুন",
        },
        path: "/apps/setting/commission",
        bg: "bg-[#FBE4E4]",
        color: "text-red-600",
      },
    ],
  },

  {
    title: { "en-BD": "Chat", "bn-BD": "চ্যাট করুন" },
    gridClass:
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-4 gap-4",
    items: [
      {
        icon: MessageCircleMore,
        title: { "en-BD": "Quick Reply", "bn-BD": "দ্রুত উত্তর" },
        desc: {
          "en-BD": "Manage Quick Reply",
          "bn-BD": "দ্রুত উত্তর পরিচালনা করুন",
        },
        path: "#",
        bg: "bg-[#e4eefb]",
        color: "text-blue-600",
      },

      {
        icon: BotMessageSquare,
        title: { "en-BD": "Auto Reply", "bn-BD": "অটো জবাব" },
        desc: {
          "en-BD": "Manage Auto Reply",
          "bn-BD": "অটো রিপ্লাই পরিচালনা করুন",
        },
        path: "#",
        bg: "bg-[#e4eefb]",
        color: "text-blue-600",
      },

      {
        icon: Megaphone,
        title: { "en-BD": "Notification", "bn-BD": "নোটিফিকেশন" },
        desc: {
          "en-BD": "Manage Chat Notification",
          "bn-BD": "চ্যাট নোটিফিকেশন পরিচালনা করুন",
        },
        path: "#",
        bg: "bg-[#e4eefb]",
        color: "text-blue-600",
      },

      {
        icon: Tag,
        title: {
          "en-BD": "Chat Keyword Tag",
          "bn-BD": "চ্যাট কীওয়ার্ড ট্যাগ",
        },
        desc: {
          "en-BD": "Manage Chat Keyword Tag",
          "bn-BD": "চ্যাট কীওয়ার্ড ট্যাগ পরিচালনা করুন",
        },
        path: "#",
        bg: "bg-[#e4eefb]",
        color: "text-blue-600",
      },
    ],
  },
];

type SettingSection = {
  isLoading: boolean;
};
type Locale = "en-BD" | "bn-BD";

const SkeletonCard = () => (
  <Card className="bg-white">
    <CardContent className="px-4">
      <div className="flex items-start md:flex-row flex-col md:space-y-0 space-y-3 space-x-2">
        <Skeleton className="w-12 h-12 rounded-md" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-32 max-w-32 " />
          <Skeleton className="h-4 w-48 max-w-48 " />
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function SettingSection({ isLoading }: SettingSection) {
  const locale = useLocale() as Locale;
  return (
    <>
      {section?.map((item, i) => (
        <div className="" key={i}>
          <section className="mb-5">
            <h2 className="text-xl mb-2 font-semibold">{item.title[locale]}</h2>
            <div className={clsx("grid gap-1", item.gridClass)}>
              {isLoading
                ? Array(item.items.length)
                    .fill(null)
                    .map((_, i) => <SkeletonCard key={i} />)
                : item.items.map(
                    ({ path, title, desc, bg, icon: Icon, color }, i) => (
                      <Link href={path} key={i}>
                        <Card>
                          <CardContent className="px-4">
                            <div className="flex flex-col md:flex-row  md:space-y-0 space-y-3 items-start space-x-2">
                              <div
                                className={clsx(
                                  "flex justify-center items-center h-12 w-12 rounded-md",
                                  bg
                                )}
                              >
                                <Icon className={clsx(color)} />
                              </div>

                              <div>
                                <h3 className="font-semibold">
                                  {title[locale]}
                                </h3>
                                <p className="text-xs">{desc[locale]}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    )
                  )}
            </div>
          </section>
        </div>
      ))}
    </>
  );
}
