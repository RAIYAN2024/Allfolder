"use client";

import { Button } from "@/components/ui/button";
import {
  useGetUserInfoQuery,
  useStoreInfoMutation,
} from "@/redux/services/authApi";
import { InfoFormData, InfoSchema } from "@/validations/info";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input, Upload, message } from "antd";
import clsx from "clsx";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

export default function Info() {
  const [messageApi, contextHolder] = message.useMessage();
  const { data: info, isLoading } = useGetUserInfoQuery();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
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
      {contextHolder}
      <div className="md:mr-4 md:ml-4 p-2">
        <Form onFinish={handleSubmit(onInfo)}>
          <Form.Item validateStatus={errors.storeURL ? "error" : "success"}>
            <Upload>
              <Button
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
            {/* <Input showCount maxLength={50} className="max-w-90 w-full" />
            {errors.bangla && (
              <p className="text-red-500 text-sm">{errors.bangla.message}</p>
            )} */}
          </Form.Item>
          <Form.Item>
            <Button>Save</Button>
          </Form.Item>
        </Form>

        {/* <div className="relative inline-flex">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <div className="w-2 h-2 bg-green-500 rounded-full absolute top-0 left-0 animate-ping"></div>
          <div className="w-2 h-2 bg-green-500 rounded-full absolute top-0 left-0 animate-pulse"></div>
        </div> */}
      </div>
    </>
  );
}
