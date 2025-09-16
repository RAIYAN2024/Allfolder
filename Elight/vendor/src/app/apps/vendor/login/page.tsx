"use client";
import AuthHeader from "@/components/auth-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { LoginFormData, LoginSchema } from "@/validations/login";
import { Form, Input } from "antd";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginMutation } from "@/redux/services/authApi";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { api } from "@/redux/services/api";
import { RiLoader2Line } from "react-icons/ri";
export default function Login() {
  const [tabs, setTabs] = useState<string>("login");
  const [serverError, setServerError] = useState<string>("");
  const router = useRouter();
  const t = useTranslations("");
  const [login, { isLoading }] = useLoginMutation();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    shouldFocusError: false,
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const onLogin = async (data: LoginFormData) => {
    try {
      const res = await login(data).unwrap();
      if (res.success) {
        setServerError("");
        reset();
        Cookies.set("accessToken", res.accessToken);
        setTimeout(() => {
          router.push("/");
        }, 400);
      }
    } catch (error: any) {
      setServerError(error?.data?.code);
    }
  };
  return (
    <>
      <AuthHeader />
      <div className="container mx-auto mt-36 p-2">
        <div className="flex justify-center md:justify-end">
          <div className="max-w-[30rem] w-full">
            <Tabs value={tabs} onValueChange={setTabs}>
              <TabsContent value="login">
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
                        validateStatus={errors.username ? "error" : ""}
                      >
                        <Controller
                          name="username"
                          control={control}
                          render={({ field }) => (
                            <>
                              <Input
                                {...field}
                                //   size="large"
                                placeholder={t(
                                  "Vendor.Login.Placeholder.username"
                                )}
                                className="text-lg!"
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
                                //   size="large"
                                {...field}
                                placeholder={t(
                                  "Vendor.Login.Placeholder.password"
                                )}
                                className="text-lg!"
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
                        <Button size="lg" className="w-full rounded-lg text-lg">
                          {isLoading ? (
                            <>
                              <RiLoader2Line
                                size={20}
                                className="animate-spin"
                              />
                              {t("Vendor.Login.Button")}{" "}
                              {/* Keep the text next to spinner */}
                            </>
                          ) : (
                            t("Vendor.Login.Button")
                          )}
                        </Button>
                      </Form.Item>
                    </Form>
                  </CardContent>
                  {/* <CardFooter className="flex flex-col items-end text-sm">
                    <span>Reset Password</span>
                    <span>Create an new account</span>
                  </CardFooter> */}
                  <p className="text-sm text-gray-400 text-center">
                    By logging in, you agree to our{" "}
                    <a href="/terms" className="text-slate-950 hover:underline">
                      Terms
                    </a>{" "}
                    and{" "}
                    <a
                      href="/privacy"
                      className="text-slate-950 hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>

                  <CardFooter className="flex flex-col text-sm text-gray-500 space-y-2 -mt-5">
                    {/* Terms & Privacy - Centered */}

                    {/* Forgot Password - Right */}
                    <div className="w-full flex justify-end">
                      <a
                        href="/forgot-password"
                        className="hover:underline text-gray-600"
                      >
                        Forgot password?
                      </a>
                    </div>

                    {/* Create New Account - Right */}
                    <div className="w-full flex justify-end space-x-2">
                      <span>{t("Vendor.Login.Footer.create_new")}</span>
                      <a
                        href="/signup"
                        className="text-blue-600 hover:underline"
                      >
                        Sign up
                      </a>
                    </div>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </>
  );
}
