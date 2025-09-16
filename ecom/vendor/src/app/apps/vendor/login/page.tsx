"use client";

import AuthHeader from "@/components/auth-header";
import AuthSection from "@/components/auth-section";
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
import { Form, Input } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { LoginForm, LoginSchema } from "@/validations/login";
import { zodResolver } from "@hookform/resolvers/zod";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
export default function Login() {
  const t = useTranslations("");
  const [tabs, setTabs] = useState<string>("login");
  const [serverError, setServerError] = useState<string>("");
  const [login] = useLoginMutation();
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
    shouldFocusError: false,
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const onLogin = async (data: LoginForm) => {
    try {
      const res = await login(data).unwrap();
      if (res.success) {
        Cookies.set("accessToken", res.accessToken);
        setTimeout(() => {
          router.replace("/");
        }, 1500);
      }
    } catch (error: any) {
      setServerError(error?.data?.code);
    }
  };

  return (
    <>
      <AuthHeader />
      <div className="container mx-auto md:mt-36 mt-10 lg:px-36">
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
                        validateStatus={
                          errors.username?.message ? "error" : "success"
                        }
                      >
                        <Controller
                          name="username"
                          control={control}
                          render={({ field }) => (
                            <>
                              <Input
                                {...field}
                                className="text-lg!"
                                placeholder={t(
                                  "Auth.Login.Placeholder.username"
                                )}
                              />
                              {(errors.username || serverError) && (
                                <p className="auth_error">
                                  {errors.username?.message
                                    ? t(
                                        `Validations.Login.${errors.username?.message}`
                                      )
                                    : t(`ServerError.${serverError}`)}
                                </p>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>

                      <Form.Item
                        validateStatus={
                          errors.password?.message ? "error" : "success"
                        }
                      >
                        <Controller
                          name="password"
                          control={control}
                          render={({ field }) => (
                            <>
                              <Input.Password
                                {...field}
                                className="text-lg!"
                                placeholder={t(
                                  "Auth.Login.Placeholder.password"
                                )}
                              />
                              {errors.password && (
                                <p className="auth_error">
                                  {t(
                                    `Validations.Login.${errors.password?.message}`
                                  )}
                                </p>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>

                      <Form.Item style={{ marginBottom: 0 }}>
                        <Button
                          size="lg"
                          className="w-full text-lg rounded-lg"
                          type="submit"
                        >
                          {t("Auth.Login.Button")}
                        </Button>

                        <div className="text-sm/5!  text-gray-600 leading-relaxed mt-8">
                          {t("Auth.Privacy.click_login")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-sans  hover:underline"
                          >
                            {t("Auth.Privacy.terms")}
                          </a>{" "}
                          {t("Auth.Privacy.and")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-sans hover:underline"
                          >
                            {t("Auth.Privacy.privacy")}
                          </a>
                        </div>

                        <div className="flex justify-end">
                          <span>{t("Auth.Login.Footer.reset")}</span>
                        </div>
                      </Form.Item>
                    </Form>
                  </CardContent>
                  <CardFooter className="justify-center">
                    <div className="space-x-1">
                      <span>{t("Auth.Login.Footer.new_account")}</span>
                      <Link href="/apps/vendor/signup">
                        {t("Auth.Login.Footer.link")}
                      </Link>
                    </div>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      <AuthSection />
    </>
  );
}
