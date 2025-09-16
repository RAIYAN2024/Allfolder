"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form, Input } from "antd";
import { Controller, useForm } from "react-hook-form";
import { LoginSchema, LoginSchemaType } from "@/lib/schema/login";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useTranslations } from "next-intl";
import Header from "@/components/header";
import axios from "axios";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
export default function LoginPage() {
  const t = useTranslations("Vendor");
  const [tabs, setTabs] = useState<string>("login");
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginSchemaType) => {
    try {
      const res = await axios.post("/api/vendor/login", data, {
        headers: { "Content-Type": "application/json" },
      });
      if (res.status === 201) {
        reset();
        setServerError("");
        setTimeout(() => {
          router.push("/apps/home/new");
        }, 2000);
        Cookies.set("vendor_id", res.data?.id);
      }
    } catch (error: any) {
      setServerError(error.response?.data.message);
      console.log(error.response?.data.message);
    }
  };

  return (
    <>
      <Header />
      <div className="container mx-auto mt-20 p-2 2xl:px-17">
        <div className="flex justify-end">
          <div className="max-w-[30rem] w-full">
            <Tabs value={tabs}>
              <TabsContent value="login">
                <Card className="border-none shadow-none">
                  <CardHeader>
                    <CardTitle className="text-2xl/7 font-bold">
                      {t("Login.Tabs_1.Title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Form
                      onFinish={handleSubmit(onSubmit)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                        }
                      }}
                    >
                      <Controller
                        name="username"
                        control={control}
                        render={({ field }) => (
                          <>
                            <Form.Item
                              validateStatus={
                                errors.username || serverError ? "error" : ""
                              }
                              style={{ marginBottom: 17 }}
                            >
                              <Input
                                size="large"
                                {...field}
                                placeholder={t(
                                  "Login.Tabs_1.Placeholder.username"
                                )}
                              />
                              {(errors.username?.message || serverError) && (
                                <span className="text-red-500 text-[18px]">
                                  {errors.username?.message
                                    ? t(
                                        `Login.Tabs_1.Error.${errors.username.message}`
                                      )
                                    : t(`Login.Tabs_1.Error.${serverError}`)}
                                </span>
                              )}
                            </Form.Item>
                          </>
                        )}
                      />

                      <Controller
                        name="password"
                        control={control}
                        render={({ field }) => (
                          <>
                            <Form.Item
                              validateStatus={errors.password ? "error" : ""}
                              style={{ marginBottom: 35 }}
                            >
                              <Input.Password
                                aria-label="password"
                                size="large"
                                {...field}
                                placeholder={t(
                                  "Login.Tabs_1.Placeholder.password"
                                )}
                              />
                              {errors.password?.message && (
                                <span className="text-red-500 text-[18px]">
                                  {t(
                                    `Login.Tabs_1.Error.${errors.password?.message}`
                                  )}
                                </span>
                              )}
                            </Form.Item>
                          </>
                        )}
                      />

                      <Form.Item>
                        <Button
                          size="lg"
                          className="w-full text-[18px] font-sans"
                        >
                          {t("Login.Tabs_1.Button.login")}
                        </Button>
                      </Form.Item>
                    </Form>
                  </CardContent>

                  <CardFooter className="flex flex-col items-end">
                    <span
                      onClick={() => setTabs("forgot_pass")}
                      className="text-sm"
                    >
                      {t("Login.Tabs_1.Footer.reset")}
                    </span>
                    <span className="text-sm">
                      {t("Login.Tabs_1.Footer.create")}
                    </span>
                  </CardFooter>
                </Card>
              </TabsContent>
              <TabsContent value="forgot_pass"></TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </>
  );
}
