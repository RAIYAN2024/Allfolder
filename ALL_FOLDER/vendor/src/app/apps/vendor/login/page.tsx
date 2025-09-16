"use client";
import Faq from "@/components/auth-faq";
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
import { LoginFormData, LoginSchema } from "@/lib/schemas/login";
import { useLoginMutation } from "@/redux/services/authApi";
import extractErrorMessage from "@/utils/server-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input } from "antd";
import { useCookies } from "next-client-cookies";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
export default function Login() {
  const t = useTranslations("");
  const [login] = useLoginMutation();
  const router = useRouter();
  const cookies = useCookies();
  const [serverError, setServerError] = useState("");
  const [tabs, setTabs] = useState<string>("login");
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    shouldFocusError: false,
    mode: "onSubmit",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await login(data).unwrap();
      if (res.success) {
        setServerError("");
        cookies.set("accessToken", res.accessToken);
        setTimeout(() => {
          router.push("/");
        }, 400);
        reset();
      }
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      setServerError(errorMessage);
    }
  };
  return (
    <>
      <AuthHeader />
      <div className="container mx-auto mt-20 p-2">
        <div className="flex justify-center md:justify-end items-center">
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
                    <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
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
                                size="large"
                                {...field}
                                placeholder={t(
                                  "Vendor.Login.Placeholder.username"
                                )}
                                className="mb-1.5!"
                              />
                              {(errors.username || serverError) && (
                                <span className="text-lg text-red-500">
                                  {errors.username
                                    ? t(
                                        `Error.Login.Validation.${errors.username?.message}`
                                      )
                                    : t(
                                        `Error.Login.ServerError.${serverError}`
                                      )}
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
                                aria-label="password"
                                autoCapitalize="off"
                                size="large"
                                {...field}
                                placeholder={t(
                                  "Vendor.Login.Placeholder.password"
                                )}
                                className="mb-1.5!"
                              />

                              {errors.password && (
                                <span className="text-lg text-red-500">
                                  {t(
                                    `Error.Login.Validation.${errors.password?.message}`
                                  )}
                                </span>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>

                      <Form.Item>
                        <Button
                          size="lg"
                          className="w-full md:text-lg font-normal"
                        >
                          {t("Vendor.Login.Button")}
                        </Button>
                      </Form.Item>
                    </Form>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-1 items-end">
                    <div className="text-sm font-sans cursor-pointer">
                      {t("Vendor.Login.Footer.reset")}
                    </div>
                    <Link
                      href="/apps/vendor/signup"
                      className="text-sm font-sans"
                    >
                      {t("Vendor.Login.Footer.create_new")}
                    </Link>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        <Faq />
      </div>
    </>
  );
}
