"use client";

import { useLoginMutation } from "@/redux/services/authApi";
import { useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form, Input } from "antd";
import { Button } from "@/components/ui/button";
import { LoginFormData, LoginSchema } from "@/validations/login";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import AuthHeader from "@/components/authHeader";
import { TbLoader } from "react-icons/tb";
export default function Login() {
  const t = useTranslations("");
  const [login, { isLoading }] = useLoginMutation();
  const router = useRouter();
  const [serverError, setServerError] = useState<string>("");
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    shouldFocusError: false,
    resolver: zodResolver(LoginSchema),
    defaultValues: { username: "", password: "" },
  });

  const onLogin = async (user: LoginFormData) => {
    try {
      const res = await login(user).unwrap();
      if (res.success) {
        reset();
        setServerError("");
        Cookies.set("accessToken", res.accessToken);
        setTimeout(() => {
          router.push("/");
        }, 1000);
      }
    } catch (error: any) {
      setServerError(error?.data?.code);
    }
  };
  return (
    <>
      <AuthHeader />
      <div className="container mx-auto mt-36 p-2">
        <div className="flex md:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">
                  {t("Vendor.Login.Title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form onFinish={handleSubmit(onLogin)}>
                  <Form.Item
                    style={{ marginBottom: 14 }}
                    validateStatus={
                      errors.username || serverError ? "error" : ""
                    }
                  >
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Input
                            className="text-lg!"
                            {...field}
                            placeholder={t("Vendor.Login.Placeholder.username")}
                          />
                          {(errors.username || serverError) && (
                            <span className="text-lg text-red-500">
                              {errors.username
                                ? t(
                                    `Validation.Login.${errors.username.message}`
                                  )
                                : t(`ServerError.${serverError}`)}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Item>

                  <Form.Item
                    style={{ marginBottom: 35 }}
                    validateStatus={errors.password ? "error" : ""}
                  >
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Input.Password
                            className="text-lg!"
                            {...field}
                            placeholder={t("Vendor.Login.Placeholder.password")}
                          />
                          {errors.password && (
                            <span className="text-lg text-red-500">
                              {t(
                                `Validation.Login.${errors.password?.message}`
                              )}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button className="w-full rounded-lg text-lg" size="lg">
                      {isLoading ? (
                        <>
                          <TbLoader className="animate-spin" />{" "}
                          {t("Vendor.Login.Button")}
                        </>
                      ) : (
                        t("Vendor.Login.Button")
                      )}
                    </Button>
                  </Form.Item>

                  <div className="policy text-center">
                    <span>
                      পরবর্তীতে ক্লিক করার মাধ্যমে, আপনি এখানে সম্মতি দিচ্ছেন
                      শর্ত & নীতিমালা এবং প্রাইভেসি পলিসি
                    </span>
                  </div>
                </Form>
              </CardContent>

              <CardFooter className="flex flex-col text-sm text-gray-500 space-y-2 -mt-5">
                {/* Terms & Privacy - Centered */}

                {/* Forgot Password - Right */}
                <div className="w-full flex justify-end">
                  <a
                    href="/forgot-password"
                    className="hover:underline text-gray-600"
                  >
                    পাসওয়ার্ড রিসেট করুন
                  </a>
                </div>

                {/* Create New Account - Right */}
                <div className="w-full flex justify-end space-x-2">
                  <span>{t("Vendor.Login.Footer.create_new")}</span>
                  <a href="/signup" className="text-blue-600 hover:underline">
                    Sign up
                  </a>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
