"use client";

import Faq from "@/components/auth-faq";
import AuthHeader from "@/components/auth-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useResend } from "@/hooks/resend";
import { SignupFormData, SignupSchema } from "@/lib/schemas/signup";
import {
  useSendOTPMutation,
  useSignupMutation,
  useVerifyOTPMutation,
} from "@/redux/services/authApi";
import extractErrorMessage from "@/utils/server-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input } from "antd";
import { useCookies } from "next-client-cookies";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
} from "react-hook-form";
export interface setTabs {
  setTabs: (value: string) => void;
}

export interface EmailProps extends setTabs {
  isResend: boolean;
  start: () => void;
}

export interface VerifyOTPProps extends setTabs {
  isResend: boolean;
  countdown: number;
  start: () => void;
}
export default function Signup() {
  const { isResend, countdown, start, reset } = useResend(60);
  const [tabs, setTabs] = useState("email");
  const methods = useForm<SignupFormData>({
    resolver: zodResolver(SignupSchema),
    shouldFocusError: false,
    mode: "onChange",
    reValidateMode: "onSubmit",
    defaultValues: {
      email: "",
      code: "",
      password: "",
      cpassword: "",
      store_name: { en: "", bn: "" },
      vendor_name: "",
      mobile: "",
    },
  });
  return (
    <>
      <AuthHeader />
      <div className="container mx-auto mt-20 p-2">
        <div className="flex justify-center md:justify-end items-center">
          <div className="max-w-[30rem] w-full">
            <FormProvider {...methods}>
              <Tabs value={tabs} onValueChange={setTabs}>
                <TabsContent value="email">
                  <EmailSend
                    setTabs={setTabs}
                    start={start}
                    isResend={isResend}
                  />
                </TabsContent>
                <TabsContent value="verify_otp">
                  <VerifyOTP
                    setTabs={setTabs}
                    start={start}
                    isResend={isResend}
                    countdown={countdown}
                  />
                </TabsContent>

                <TabsContent value="store_info">
                  <StoreInfo setTabs={setTabs} />
                </TabsContent>
              </Tabs>
            </FormProvider>
          </div>
        </div>
        <Faq />
      </div>
    </>
  );
}

function EmailSend({ setTabs, start, isResend }: EmailProps) {
  const t = useTranslations("");
  const [sendOTP] = useSendOTPMutation();
  const [serverError, setServerError] = useState("");
  const {
    control,
    getValues,
    trigger,
    formState: { errors },
  } = useFormContext<SignupFormData>();
  const onSubmit = async () => {
    const isValid = await trigger("email");
    if (!isValid) return;
    try {
      const email = getValues("email");
      const res = await sendOTP({ email }).unwrap();
      if (res.success) {
        setTabs("verify_otp");
        start();
      }
    } catch (error) {
      setServerError(extractErrorMessage(error));
    }
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {t("Vendor.Signup.Tabs_1.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={onSubmit}>
            <Form.Item
              validateStatus={errors.email || serverError ? "error" : ""}
            >
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t("Vendor.Signup.Tabs_1.Placeholder.email")}
                      className="mb-1.5!"
                    />
                    {(errors.email || serverError) && (
                      <span className="text-lg text-red-500">
                        {errors.email
                          ? t(
                              `Error.Signup.Validation.${errors.email?.message}`
                            )
                          : t(`Error.Signup.ServerError.${serverError}`)}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item>
              <Button className="w-full text-lg" size="lg" disabled={!isResend}>
                {t("Vendor.Signup.Button.verify")}
              </Button>
            </Form.Item>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          {/* Terms Text */}
          <div className="text-center space-y-2">
            <p className="text-sm">
              {/* আপনার কি ইতিমধ্যে একটি অ্যাকাউন্ট আছে? লগইন করতে{" "} */}
              {t("Vendor.Signup.Tabs_1.Footer.already_have")}{" "}
              <Link href="/apps/vendor/login">Log in</Link>
            </p>

            {/* <p className="text-xs text-gray-600 leading-relaxed">
                        পরবর্তীতে ক্লিক করার মাধ্যমে আপনি এখানে সম্মত নিচেছেন{" "}
                        <Link href="#" className="text-orange-600 underline">
                          শর্ত ও নীতিমালা
                        </Link>{" "}
                        এবং{" "}
                        <Link href="#" className="text-orange-600 underline">
                          প্রাইভেসি পলিসি
                        </Link>
                      </p> */}
          </div>
          {/* <span className="text-sm/4.5">
                      {t("Vendor.Signup.Tabs_1.Footer.already_have")}{" "}
                      <Link href="/apps/vendor/login">Log in</Link>
                    </span> */}
        </CardFooter>
      </Card>
    </>
  );
}

function VerifyOTP({ setTabs, countdown, isResend, start }: VerifyOTPProps) {
  const t = useTranslations("");
  const [verifyOTP] = useVerifyOTPMutation();
  const {
    control,
    watch,
    trigger,
    resetField,
    getValues,
    formState: { errors },
  } = useFormContext<SignupFormData>();
  const email = watch("email");
  const onSubmit = async () => {
    const isValid = await trigger(["code", "password", "cpassword"]);
    if (!isValid) return;
    try {
      const { email, code } = getValues();
      const res = await verifyOTP({ email, code }).unwrap();
      if (res.success) {
        setTabs("store_info");
      }
    } catch (error) {}
  };

  const handleBack = () => {
    setTabs("email");
    resetField("code", { defaultValue: "" });
    resetField("password", { defaultValue: "" });
    resetField("cpassword", { defaultValue: "" });
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {t("Vendor.Signup.Tabs_2.Title")}
          </CardTitle>
          <CardDescription>
            <div className="text-center px-4">
              <p className="text-[18px] text-gray-600">
                {t("Vendor.Signup.Tabs_2.Description.sent_to")}{" "}
                <span className="font-medium">{email}</span>
                <span className="font-medium">
                  {" "}
                  {t("Vendor.Signup.Tabs_2.Description.sent_email")}
                </span>
              </p>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={onSubmit}>
            <Form.Item validateStatus={errors.code ? "error" : ""}>
              <Controller
                name="code"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t("Vendor.Signup.Tabs_2.Placeholder.code")}
                      maxLength={6}
                      className="mb-1.5!"
                    />
                    {errors.code && (
                      <span className="text-lg text-red-500">
                        {t(`Error.Signup.Validation.${errors.code?.message}`)}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            {/* Resend Code */}
            <div className="text-center mb-6">
              <span className="text-sm text-gray-600">
                {t("Vendor.Signup.Tabs_2.Description.not_receive")}{" "}
              </span>
              {isResend ? (
                <button
                  type="button"
                  onClick={() => start()}
                  className="text-sm text-[#317FFF] font-medium cursor-pointer"
                >
                  {t("Vendor.Signup.Button.send")}
                </button>
              ) : (
                <span className="text-[#317FFF] font-semibold cursor-pointer">
                  {t("Vendor.Signup.Button.resend_in")}({countdown}s)
                </span>
              )}
            </div>

            <Form.Item
              validateStatus={errors.password ? "error" : ""}
              style={{ marginBottom: 8 }}
            >
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <>
                    <Input.Password
                      {...field}
                      size="large"
                      placeholder={t(
                        "Vendor.Signup.Tabs_2.Placeholder.password"
                      )}
                      className="mb-1.5!"
                    />

                    {errors.password && (
                      <span className="text-lg text-red-500">
                        {t(
                          `Error.Signup.Validation.${errors.password?.message}`
                        )}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item validateStatus={errors.cpassword ? "error" : ""}>
              <Controller
                name="cpassword"
                control={control}
                render={({ field }) => (
                  <>
                    <Input.Password
                      {...field}
                      size="large"
                      placeholder={t(
                        "Vendor.Signup.Tabs_2.Placeholder.password"
                      )}
                      className="mb-1.5!"
                    />

                    {errors.cpassword && (
                      <span className="text-lg text-red-500">
                        {t(
                          `Error.Signup.Validation.${errors.cpassword?.message}`
                        )}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item>
              <div className="flex space-x-3 pt-2">
                <Button className="flex-1 text-md">
                  {t("Vendor.Signup.Button.next")}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={handleBack}
                  className="flex-1"
                >
                  {t("Vendor.Signup.Button.back")}
                </Button>
              </div>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}

function StoreInfo({ setTabs }: setTabs) {
  const t = useTranslations("");
  const [Signup] = useSignupMutation();
  const router = useRouter();
  const cookies = useCookies();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useFormContext<SignupFormData>();
  const onSubmit = async (data: SignupFormData) => {
    try {
      const res = await Signup(data).unwrap();
      if (res.success) {
        reset(),
          setTimeout(() => {
            cookies.set("token", res.token);
            router.push("/");
          }, 2500);
      }
    } catch (error) {}
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {t("Vendor.Signup.Tabs_3.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form onFinish={handleSubmit(onSubmit)}>
            <Form.Item validateStatus={errors.store_name?.en ? "error" : ""}>
              <Controller
                name="store_name.en"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      showCount
                      maxLength={50}
                      placeholder={t(
                        "Vendor.Signup.Tabs_3.Placeholder.store_name"
                      )}
                      className="mb-1.5!"
                    />
                    {errors.store_name?.en && (
                      <span className="text-lg text-red-500">
                        {t(
                          `Error.Signup.Validation.${errors.store_name.en.message}`
                        )}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item validateStatus={errors.store_name?.en ? "error" : ""}>
              <Controller
                name="mobile"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      maxLength={11}
                      placeholder={t("Vendor.Signup.Tabs_3.Placeholder.mobile")}
                      className="mb-1.5!"
                    />
                    {errors.mobile && (
                      <span className="text-lg text-red-500">
                        {t(`Error.Signup.Validation.${errors.mobile.message}`)}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item validateStatus={errors.store_name?.en ? "error" : ""}>
              <Controller
                name="vendor_name"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t(
                        "Vendor.Signup.Tabs_3.Placeholder.vendor_name"
                      )}
                      className="mb-1.5!"
                    />
                    {errors.vendor_name && (
                      <span className="text-lg text-red-500">
                        {t(
                          `Error.Signup.Validation.${errors.vendor_name.message}`
                        )}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item>
              <div className="flex space-x-3 pt-2">
                <Button className="flex-1 text-md">
                  {t("Vendor.Signup.Button.next")}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setTabs("verify_otp")}
                  className="flex-1"
                >
                  {t("Vendor.Signup.Button.back")}
                </Button>
              </div>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
