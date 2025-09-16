"use client";
import {
  Blocks,
  Bot,
  ChartPie,
  Film,
  MessageCircle,
  Settings2,
} from "lucide-react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocale } from "next-intl";

const features = [
  {
    icon: Settings2,
    title: "Customizable Layouts",
    description:
      "Design your space with drag-and-drop simplicity—create grids, lists, or galleries in seconds.",
  },
  {
    icon: Blocks,
    title: "Interactive Widgets",
    description:
      "Embed polls, quizzes, or forms to keep your audience engaged.",
  },
  {
    icon: Bot,
    title: "AI-Powered Tools",
    description:
      "Generate summaries, auto-format content, or translate into multiple languages seamlessly.",
  },
  {
    icon: Film,
    title: "Media Integrations",
    description:
      "Connect with Spotify, Instagram, or your own media library for dynamic visuals and sound.",
  },
  {
    icon: ChartPie,
    title: "Advanced Analytics",
    description:
      "Track engagement, clicks, and user activity with intuitive charts and reports.",
  },
  {
    icon: MessageCircle,
    title: "Seamless Collaboration",
    description:
      "Comment, tag, and assign tasks directly within your documents.",
  },
];

const stepDetails = {
  1: "Enter your mobile number to receive a verification code. This will be your primary contact method for order notifications and account updates.",
  2: "Provide your business email address and complete physical address. This information helps customers and Daraz reach you for business communications.",
  3: "Upload a clear photo of your national ID or passport and provide your bank account details for payment processing. All information is securely encrypted.",
  4: "Add your first products with high-quality photos and detailed descriptions. Once approved, customers can start placing orders immediately!",
};
const stepTitle = {
  en: "Steps to Start Selling",
  bn: "সেল শুরু করার প্রতিটি পদক্ষেপ",
};
const stepDescription = {
  en: "Sign up now to be a Elight Vendor! Elight offers good opportunity and support for you to dive into the market and grow your customer base with ease. As a Elight Vendor, you will get access to various resourses to helo you drive your business on our platform.",
  bn: "Elight বিক্রেতা হতে এখনই সাইন আপ করুন! Elight আপনাকে বাজারে প্রবেশ করতে এবং সহজেই আপনার গ্রাহক সংখ্যা বৃদ্ধি করার জন্য ভালো সুযোগ এবং সহায়তা প্রদান করে। একজন Elight বিক্রেতা হিসেবে, আপনি আমাদের প্ল্যাটফর্মে আপনার ব্যবসা পরিচালনা করতে বিভিন্ন সম্পদের অ্যাক্সেস পাবেন।",
};

const featureTitle = {
  en: "New Vendor Benifits",
  bn: "নতুন বিক্রেতার সুবিধা",
};

const translations = {
  en: {
    title: "Steps to Start Selling",
    needHelp: "Need Help",
    description:
      "Sign up now to be a Daraz Seller! Daraz offers good opportunity and support for you to dive into the market and grow your customer base with ease. As a Daraz Seller, you will get access to various resources to help you drive your business on our platform.",
    signUpButton: "Sign up now",
    stepTitles: {
      1: "Sign up with a phone number",
      2: "Fill in contact email & address details",
      3: "Submit ID and Bank Account details",
      4: "Upload products and get orders!",
    },
    stepDetails: {
      1: "Enter your mobile number to receive a verification code. This will be your primary contact method for order notifications and account updates.",
      2: "Provide your business email address and complete physical address. This information helps customers and Daraz reach you for business communications.",
      3: "Upload a clear photo of your national ID or passport and provide your bank account details for payment processing. All information is securely encrypted.",
      4: "Add your first products with high-quality photos and detailed descriptions. Once approved, customers can start placing orders immediately!",
    },
  },
  bn: {
    title: "বিক্রয় শুরু করার ধাপসমূহ",
    needHelp: "সাহায্য প্রয়োজন",
    description:
      "এখনই দারাজ বিক্রেতা হতে সাইন আপ করুন! দারাজ আপনাকে বাজারে প্রবেশ করতে এবং সহজেই আপনার গ্রাহক ভিত্তি বৃদ্ধি করতে ভাল সুযোগ এবং সহায়তা প্রদান করে। একজন দারাজ বিক্রেতা হিসেবে, আপনি আমাদের প্ল্যাটফর্মে আপনার ব্যবসা পরিচালনায় সহায়তা করার জন্য বিভিন্ন সংস্থানে অ্যাক্সেস পাবেন।",
    signUpButton: "এখনই সাইন আপ করুন",
    stepTitles: {
      1: "ফোন নম্বর দিয়ে সাইন আপ করুন",
      2: "যোগাযোগের ইমেইল এবং ঠিকানার বিবরণ পূরণ করুন",
      3: "আইডি এবং ব্যাংক অ্যাকাউন্টের বিবরণ জমা দিন",
      4: "পণ্য আপলোড করুন এবং অর্ডার পান!",
    },
    stepDetails: {
      1: "একটি যাচাইকরণ কোড পেতে আপনার মোবাইল নম্বর লিখুন। এটি অর্ডার বিজ্ঞপ্তি এবং অ্যাকাউন্ট আপডেটের জন্য আপনার প্রাথমিক যোগাযোগ মাধ্যম হবে।",
      2: "আপনার ব্যবসায়িক ইমেইল ঠিকানা এবং সম্পূর্ণ শারীরিক ঠিকানা প্রদান করুন। এই তথ্য গ্রাহক এবং দারাজকে ব্যবসায়িক যোগাযোগের জন্য আপনার কাছে পৌঁছাতে সাহায্য করে।",
      3: "আপনার জাতীয় পরিচয়পত্র বা পাসপোর্টের একটি স্পষ্ট ছবি আপলোড করুন এবং পেমেন্ট প্রক্রিয়াকরণের জন্য আপনার ব্যাংক অ্যাকাউন্টের বিবরণ প্রদান করুন। সমস্ত তথ্য নিরাপদভাবে এনক্রিপ্ট করা হয়।",
      4: "উচ্চ মানের ছবি এবং বিস্তারিত বিবরণ সহ আপনার প্রথম পণ্য যোগ করুন। অনুমোদিত হওয়ার পর, গ্রাহকরা অবিলম্বে অর্ডার দিতে পারবেন!",
    },
  },
};
const AuthSection = () => {
  const locale = useLocale();
  const [expandedSteps, setExpandedSteps] = useState<number[]>([]);
  const t = translations[locale.split("-")[0] as "en" | "bn"];
  const toggleStep = (stepNumber: number) => {
    setExpandedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((step) => step !== stepNumber)
        : [...prev, stepNumber]
    );
  };
  return (
    <>
      <div className="min-h-screen flex items-center justify-center py-12">
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-center">
            {featureTitle[locale.split("-")[0] as "en" | "bn"]}
          </h2>
          <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-screen-lg mx-auto px-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col bg-white rounded-xl py-6 px-5 "
              >
                <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                  <feature.icon className="h-6 w-6" />
                </div>
                <span className="text-lg font-semibold">{feature.title}</span>
                <p className="mt-1 text-foreground/80 text-[15px]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 mb-20 ">
        {/* Main content */}
        <div className="max-w-[1300px] mx-auto px-2 py-12">
          <h1 className="text-4xl font-semibold text-center text-gray-800 mb-16">
            {t.title}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left side - Description and CTA */}
            <div className="space-y-6">
              <p className="text-gray-600 text-lg leading-relaxed">
                {t.description}
              </p>
              <Button className=" text-lg font-medium h-[56px]!">
                {t.signUpButton}
              </Button>
            </div>

            {/* Right side - Steps list */}
            <div className="space-y-4">
              {[1, 2, 3, 4].map((stepNumber) => {
                const isExpanded = expandedSteps.includes(stepNumber);
                return (
                  <div
                    key={stepNumber}
                    className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleStep(stepNumber)}
                      className="w-full flex items-center justify-between p-5.5 whitespace-normal  transition-all duration-200 cursor-pointer text-left group"
                    >
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl font-semibold text-gray-800">
                          {stepNumber}.
                        </span>
                        <span className="text-lg font-medium text-gray-800">
                          {
                            t.stepTitles[
                              stepNumber as keyof typeof t.stepTitles
                            ]
                          }
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-7 h-7 text-gray-400 transition-all duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden cursor-pointer ${
                        isExpanded
                          ? "max-h-32 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                      onClick={() => toggleStep(stepNumber)}
                    >
                      <div className="px-4 pb-4 pt-0">
                        <div className="pl-10 text-gray-600 leading-relaxed transform transition-transform duration-300 ease-in-out">
                          <p onClick={(e) => e.stopPropagation()}>
                            {
                              t.stepDetails[
                                stepNumber as keyof typeof t.stepDetails
                              ]
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthSection;
