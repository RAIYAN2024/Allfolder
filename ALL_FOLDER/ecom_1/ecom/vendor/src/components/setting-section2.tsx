"use client";

import Link from "next/link";
import React from "react";
import {
  User,
  Users,
  MapPin,
  CreditCard,
  Shield,
  FileText,
  Database,
  Folder,
  Zap,
  UserCheck,
  FileCheck,
  MessageCircle,
  Video,
  Bell,
  Rocket,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "./ui/skeleton";

type CardItem = {
  icon: React.ComponentType<{ className?: string }>;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  href: string;
  bg?: string;
  color?: string;
};

type Section = {
  titleBn: string;
  titleEn: string;
  items: CardItem[];
  gridClass?: string;
};

type DashboardCardsProps = {
  sections?: Section[];
  lang: "en-BD" | "bn-BD";
  isLoading?: boolean;
};

const SkeletonCard = () => (
  <Card className="bg-white">
    <CardContent className="px-4">
      <div className="flex items-start md:flex-row flex-col md:space-y-0 space-y-3 space-x-4">
        <Skeleton className="w-12 h-12 rounded-full" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-48" />
          {/* <div className="h-4 w-32 bg-gray-200 rounded" /> */}
          {/* <div className="h-3 w-48 bg-gray-100 rounded" /> */}
        </div>
      </div>
    </CardContent>
  </Card>
);

// Default sections data inside the component
const defaultSections: Section[] = [
  {
    titleBn: "ব্যবসা তথ্য পূর্ণ",
    titleEn: "Business Information",
    gridClass: "grid-cols-1 md:grid-cols-3",
    items: [
      {
        icon: User,
        titleEn: "Seller Profile",
        titleBn: "বিক্রেতা প্রোফাইল",
        descEn: "Manage seller profile",
        descBn: "বিক্রেতা প্রোফাইল পরিচালনা করুন",
        href: "/vendor/profile",
      },
      {
        icon: Users,
        titleEn: "Business Information",
        titleBn: "ব্যবসা তথ্য পূর্ণ",
        descEn: "Your important information",
        descBn: "আপনার গুরুত্ব তথ্য",
        href: "/vendor/business-info",
      },
      {
        icon: MapPin,
        titleEn: "Citizen Business Portal",
        titleBn: "নাগরিক ব্যবসায়ী পোর্টাল",
        descEn: "Manage city updates",
        descBn: "নগরের আপডেট পরিচালনা করুন",
        href: "/vendor/portal",
      },
    ],
  },
  {
    titleBn: "অধীনীত নেভিগেশন",
    titleEn: "Navigation",
    gridClass: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    items: [
      {
        icon: CreditCard,
        titleEn: "Bank Account",
        titleBn: "ব্যাংক অ্যাকাউন্ট",
        descEn: "Manage bank",
        descBn: "ব্যাংক পরিচালনা করুন",
        bg: "bg-red-100",
        color: "text-red-600",
        href: "/vendor/bank",
      },
      {
        icon: Shield,
        titleEn: "Commission",
        titleBn: "কমিশন",
        descEn: "Manage commission",
        descBn: "কমিশন পরিচালনা করুন",
        bg: "bg-red-100",
        color: "text-red-600",
        href: "/vendor/commission",
      },
    ],
  },
  {
    titleBn: "নাগরিক",
    titleEn: "Citizen",
    gridClass: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    items: [
      {
        icon: FileText,
        titleEn: "Invoice Fleet",
        titleBn: "চালান বহর",
        descEn: "Manage invoice fleet",
        descBn: "চালান বহর পরিচালনা করুন",
        href: "/citizen/chalan",
      },
      {
        icon: Database,
        titleEn: "WAM",
        titleBn: "ওয়াম",
        descEn: "Your database account",
        descBn: "আপনার ডেটাবেস হিসাব",
        href: "/citizen/database",
      },
      {
        icon: Folder,
        titleEn: "Business Service",
        titleBn: "বিজনেস সেবা",
        descEn: "Manage database services",
        descBn: "ডেটাবেস সার্ভিস পরিচালনা করুন",
        href: "/citizen/service",
      },
      {
        icon: Zap,
        titleEn: "System Providers",
        titleBn: "সিস্টিক প্রদানকারী",
        descEn: "Manage system providers",
        descBn: "সিস্টিক প্রদানকারী পরিচালনা করুন",
        href: "/citizen/system",
      },
    ],
  },
  {
    titleBn: "ব্যবসারকারী ব্যবস্থাপনা",
    titleEn: "Merchant Management",
    items: [
      {
        icon: UserCheck,
        titleEn: "Manage Merchants",
        titleBn: "ব্যবসারকারীদের পরিচালনা করুন",
        descEn: "Manage city merchants",
        descBn: "নগরের ব্যবসারকারী ব্যবসারকারীদের ব্যবসারকারী করুন",
        href: "/vendor/users",
      },
      {
        icon: FileCheck,
        titleEn: "Manage Roles",
        titleBn: "ভূমিকা পরিচালনা করুন",
        descEn: "Manage users/consumers",
        descBn: "আপনার নগরের ইউজার/ভোক্তা পরিচালনা করুন",
        href: "/vendor/roles",
      },
    ],
  },
  {
    titleBn: "চ্যাট করুন",
    titleEn: "Chat",
    gridClass: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    items: [
      {
        icon: MessageCircle,
        titleEn: "Quick Replies",
        titleBn: "চুত উত্তর",
        descEn: "Manage quick replies",
        descBn: "চুত উত্তর পরিচালনা করুন",
        href: "/chat/quick-replies",
      },
      {
        icon: Video,
        titleEn: "RT Video",
        titleBn: "আর্টি ভিডিও",
        descEn: "Manage RT liver",
        descBn: "আর্টি লিভার পরিচালনা করুন",
        href: "/chat/videos",
      },
      {
        icon: Bell,
        titleEn: "Notifications",
        titleBn: "নোটিফিকেশন",
        descEn: "Manage chat notifications",
        descBn: "চ্যাট নোটিফিকেশন পরিচালনা করুন",
        href: "/chat/notifications",
      },
      {
        icon: Rocket,
        titleEn: "Chat Keyword Chap",
        titleBn: "চ্যাট কীওয়ার্ড চ্যাপ",
        descEn: "Manage chat keyword chap",
        descBn: "চ্যাট কীওয়ার্ড চ্যাপ পরিচালনা করুন",
        href: "/chat/keywords",
      },
    ],
  },
];

const Title = { title: { "en-BD": "Title1", "bn-BD": "Title" } };
export function DashboardCards({
  sections,
  lang,
  isLoading = false,
}: DashboardCardsProps) {
  const renderSections = sections || defaultSections;

  return (
    <>
      {renderSections.map(({ titleBn, titleEn, items, gridClass }, idx) => (
        <section key={idx} className="mb-5 mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            {lang === "bn-BD" ? titleBn : titleEn}
            <span>{Title.title["en-BD"]}</span>
          </h2>
          <div
            className={`grid gap-4 ${
              gridClass || "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {isLoading
              ? Array(items.length)
                  .fill(null)
                  .map((_, i) => <SkeletonCard key={i} />)
              : items.map(
                  ({
                    icon: Icon,
                    titleEn,
                    titleBn,
                    descEn,
                    descBn,
                    href,
                    bg,
                    color,
                  }) => (
                    <Link key={titleEn} href={href}>
                      <Card className="bg-white cursor-pointer mb-4">
                        <CardContent className="px-4">
                          <div className="flex flex-col md:flex-row md:space-y-0 space-y-3 items-start space-x-4">
                            <div
                              className={`w-12 h-12 ${
                                bg || "bg-blue-100"
                              } rounded-full flex items-center justify-center`}
                            >
                              <Icon
                                className={`w-6 h-6 ${
                                  color || "text-blue-600"
                                }`}
                              />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-800 mb-1">
                                {lang === "bn-BD" ? titleBn : titleEn}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {lang === "bn-BD" ? descBn : descEn}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  )
                )}
          </div>
        </section>
      ))}
    </>
  );
}
