"use client";

import StickyHeader from "@/components/header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { TabsContent } from "@radix-ui/react-tabs";
import { Form, Input } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import ResetPage from "../reset/page";
import PasswordPage from "../password/page";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData, LoginSchema } from "@/lib/schemas/loginSchema";
import { useLoginMutation } from "@/redux/api/authApi";
import { useCookies } from "next-client-cookies";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [tabs, setTabs] = useState<string>("login");
  const t = useTranslations("Vendor");
  const [login] = useLoginMutation();
  const cookies = useCookies();
  const router = useRouter();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await login(data).unwrap();
      if (res.success) {
        cookies.set("token", res.token);
        reset();
        setTimeout(() => {
          router.push("/");
        }, 2500);
      }
    } catch (error: unknown) {}
  };
  return (
    <>
      <StickyHeader />
      <div className="container mx-auto mt-20 p-2">
        <div className="flex md:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <Tabs value={tabs} onValueChange={setTabs}>
              <TabsContent value="login">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl font-bold font-sans">
                      {t("Login.Title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Form onFinish={handleSubmit(onSubmit)} layout="vertical">
                      <Form.Item
                        style={{ marginBottom: 18 }}
                        validateStatus={errors.username ? "error" : ""}
                      >
                        <Controller
                          name="username"
                          control={control}
                          render={({ field }) => (
                            <>
                              <Input
                                {...field}
                                size="large"
                                placeholder={t("Login.Placeholder.username")}
                              />
                              {errors.username && (
                                <span className="text-[18px] text-red-400">
                                  {errors.username.message}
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
                                {...field}
                                size="large"
                                placeholder={t("Login.Placeholder.password")}
                              />
                              {errors.password && (
                                <span className="text-[18px] text-red-400">
                                  {errors.password.message}
                                </span>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>

                      <Form.Item>
                        <Button className="w-full text-[18px]" size="lg">
                          {t("Login.Button.login")}
                        </Button>
                      </Form.Item>
                    </Form>
                  </CardContent>
                  <CardFooter className="flex flex-col items-end text-sm whitespace-nowrap space-y-2">
                    <p
                      onClick={() => setTabs("reset")}
                      className="cursor-pointer"
                    >
                      {t("Login.Footer.reset")}
                    </p>
                    <Link href="/apps/vendor/signup">
                      {t("Login.Footer.create_new")}
                    </Link>
                  </CardFooter>
                </Card>
              </TabsContent>
              <TabsContent value="reset">
                <ResetPage setTabs={setTabs} />
              </TabsContent>

              <TabsContent value="password">
                <PasswordPage setTabs={setTabs} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </>
  );
}
