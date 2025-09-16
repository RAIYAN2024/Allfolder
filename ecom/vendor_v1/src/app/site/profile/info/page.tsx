"use client";

import StoreBuilder from "@/components/store-builder";
import { Button } from "@/components/ui/button";
import {
  useGetUserInfoQuery,
  useStoreInfoMutation,
} from "@/redux/services/authApi";
import { InfoFormData, InfoSchema } from "@/validations/info";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input, Upload, message } from "antd";
import clsx from "clsx";
import { useLocale } from "next-intl";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

export default function Info() {
  const locale = useLocale();
  const [messageApi, contextHolder] = message.useMessage();
  const { data: info, isLoading } = useGetUserInfoQuery();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<InfoFormData>({
    mode: "onChange",
    shouldFocusError: false,
    resolver: zodResolver(InfoSchema),
    defaultValues: {
      storeURL: "",
      storeName: {
        en: info?.storeName?.en || "",
        bn: info?.storeName?.bn || "",
      },
    },
  });
  // ⬅️ Reset when info arrives
  useEffect(() => {
    if (info?.storeName) {
      reset({
        storeURL: info.storeURL || "",

        storeName: {
          en: info.storeName.en || "",
          bn: info.storeName.bn || "",
        },
      });
    }
  }, [info, reset]);

  const [storeInfo, { isLoading: isSaving }] = useStoreInfoMutation();
  const onInfo = async (data: InfoFormData) => {
    try {
      const res = await storeInfo(data).unwrap();
      if (res.success) {
        messageApi.success("সফলভাবে জমা দেওয়া হয়েছে");
      }
    } catch (error) {}
  };

  if (isLoading) {
    return (
      <div className="relative flex justify-center items-center h-screen">
        <div className="absolute animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-purple-500"></div>
        <img
          src="https://www.svgrepo.com/show/509001/avatar-thinking-9.svg"
          className="rounded-full h-28 w-28"
        />
      </div>
    );
  }
  return (
    <>
      <StoreBuilder />
      {contextHolder}
      <div className="md:mr-4 md:ml-4 p-2 mt-20">
        <Form onFinish={handleSubmit(onInfo)}>
          <Form.Item validateStatus={errors.storeURL ? "error" : "success"}>
            <Upload>
              <Button
                type="button"
                className={clsx(
                  "py-8 border border-dashed bg-white text-black hover:bg-white",
                  { "border-red-500": errors.storeURL }
                )}
              >
                Click to upload
              </Button>
            </Upload>

            {errors.storeURL && (
              <p className="text-red-500 text-sm">{errors.storeURL.message}</p>
            )}
          </Form.Item>
          <div className="mb-5">
            <p>
              {locale === "en-BD"
                ? "Store Name: Please don't use any sensitive or forbidden words. Notice: if you change your store name, your store link will be generated automatically based on your new store name, the old store link will LOSE EFFECT IN ONE MONTH."
                : "দোকানের নাম লেবেল:দয়া করে কোনও সংবেদনশীল বা নিষিদ্ধ শব্দ ব্যবহার করবেন না। নোটিশ: আপনি যদি আপনার দোকানের নাম পরিবর্তন করেন, আপনার দোকানের লিঙ্কটি আপনার নতুন দোকানের নামের উপর ভিত্তি করে স্বয়ংক্রিয়ভাবে উত্পন্ন হবে, পুরানো দোকানের লিঙ্কটি এক মাসের মধ্যে প্রভাব হারিয়ে যাবে।"}
            </p>
          </div>
          <Form.Item
            label="English"
            validateStatus={errors.storeName?.en ? "error" : "success"}
          >
            <Controller
              name="storeName.en"
              control={control}
              render={({ field }) => (
                <>
                  <Input
                    showCount
                    maxLength={50}
                    className="max-w-90 w-full"
                    {...field}
                  />
                  {errors.storeName?.en && (
                    <p className="text-red-500 text-sm">
                      {errors.storeName.en.message}
                    </p>
                  )}
                </>
              )}
            />
          </Form.Item>
          <Form.Item
            label="Bangla"
            validateStatus={errors.storeName?.bn ? "error" : "success"}
          >
            <Controller
              name="storeName.bn"
              control={control}
              render={({ field }) => (
                <>
                  <Input
                    showCount
                    maxLength={50}
                    className="max-w-90 w-full"
                    {...field}
                  />
                  {errors.storeName?.bn && (
                    <p className="text-red-500 text-sm">
                      {errors.storeName.bn.message}
                    </p>
                  )}
                </>
              )}
            />
          </Form.Item>
          <Form.Item>
            <Button disabled={!isDirty} size="sm">
              Save
            </Button>
          </Form.Item>
        </Form>

        <div className="space-y-4">
          <p>
            {locale === "en-BD"
              ? "Store URL: Customers can browse through your Store URL, you can share you url or QR code to social media or other website."
              : "স্টোর URL: কাস্টমাররা আপনার স্টোর URL দিয়ে ব্রাউজ করতে পারে, আপনি আপনার URL বা QR কোড অন্য সাইটে বা সামাজিক মিডিয়ায় শেয়ার করতে পারেন।"}
          </p>
          <Input
            readOnly
            className="max-w-90 w-full cursor-default"
            value={`https://wwww.elight.com.bd/shop/${info?.shopId}`}
          />
        </div>
      </div>
    </>
  );
}
