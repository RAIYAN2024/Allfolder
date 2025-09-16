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
import { useLoginMutation } from "@/redux/services/authApi";
import { LoginFormData, LoginSchema } from "@/validations/login";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Cookies from "js-cookie";
import AuthFaq from "@/components/auth-faq";

export default function Login() {
  const t = useTranslations("");
  const [tabs, setTabs] = useState<string>("login");
  const [serverError, setServerError] = useState<string>("");

  const [login, { isLoading }] = useLoginMutation();
  const router = useRouter();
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
        reset();
        router.replace("/apps/home/new");
        Cookies.set("accessToken", res.accessToken);
      }
    } catch (error: any) {
      setServerError(error?.data?.code);
    }
  };
  return (
    <>
      <AuthHeader />
      <div className="container mx-auto mt-36 p-2">
        <div className="flex lg:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <Tabs value={tabs} onValueChange={setTabs}>
              <TabsContent value="login">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">
                      {t("Auth.Login.Title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Form layout="vertical" onFinish={handleSubmit(onLogin)}>
                      <Form.Item
                        style={{ marginBottom: 15 }}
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
                                aria-label="username"
                                autoComplete="on"
                                {...field}
                                className="text-lg!"
                                placeholder={t(
                                  "Auth.Login.Placeholder.username"
                                )}
                              />
                              {(errors.username || serverError) && (
                                <p className="auth-error">
                                  {errors.username
                                    ? t(
                                        `Validations.Login.${errors.username.message}`
                                      )
                                    : t(`ServerError.${serverError}`)}
                                </p>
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
                                aria-label="password"
                                autoComplete="off"
                                {...field}
                                className="text-lg!"
                                placeholder={t(
                                  "Auth.Login.Placeholder.password"
                                )}
                              />
                              {errors.password && (
                                <p className="auth-error">
                                  {t(
                                    `Validations.Login.${errors.password.message}`
                                  )}
                                </p>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>
                      <Form.Item style={{ marginBottom: 35 }}>
                        <Button className="w-full text-lg rounded-lg" size="lg">
                          {t("Auth.Login.Button")}
                        </Button>
                        <div className="text-sm/5!  text-gray-600 leading-relaxed mt-7">
                          {t("Auth.Privacy.click_login")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-semibold hover:underline"
                          >
                            {t("Auth.Privacy.terms")}
                          </a>{" "}
                          {t("Auth.Privacy.and")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-semibold hover:underline"
                          >
                            {t("Auth.Privacy.privacy")}
                          </a>
                        </div>
                      </Form.Item>
                    </Form>
                  </CardContent>

                  <CardFooter className="flex flex-col items-end gap-2">
                    <div className="text-sm text-gray-600">
                      <span>{t("Auth.Login.Footer.reset")}</span>
                    </div>
                    <div className="text-sm">
                      <p>
                        <span className="text-gray-600">
                          {t("Auth.Login.Footer.new_account")}{" "}
                        </span>
                        <Link href="/apps/vendor/signup">
                          {t("Auth.Login.Footer.link")}
                        </Link>
                      </p>
                    </div>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      <AuthFaq />
    </>
  );
}
