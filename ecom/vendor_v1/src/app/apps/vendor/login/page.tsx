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
import { LoginFormData, LoginSchema } from "@/validations/login";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { useLoginMutation } from "@/redux/services/authApi";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Fqa from "@/components/Fqa";
import { useState } from "react";
import extractErrorMessage from "@/utils/serverError";
export default function Login() {
  const [serverError, setServerError] = useState("");
  const router = useRouter();
  const t = useTranslations("");
  const [login, { isLoading }] = useLoginMutation();
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    shouldFocusError: false,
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
        Cookies.set("accessToken", res.accessToken);
        reset();
        setTimeout(() => {
          router.replace("/");
        }, 400);
      }
    } catch (error) {
      setServerError(extractErrorMessage(error));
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
                  {t("Auth.Login.Title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form layout="vertical" onFinish={handleSubmit(onLogin)}>
                  <Form.Item
                    style={{ marginBottom: 16 }}
                    validateStatus={errors.username ? "error" : undefined}
                  >
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Input
                            {...field}
                            className="text-lg!"
                            placeholder={t("Auth.Login.Placeholder.username")}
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
                    style={{ marginBottom: 36 }}
                    validateStatus={errors.password ? "error" : undefined}
                  >
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Input.Password
                            {...field}
                            className="text-lg!"
                            placeholder={t("Auth.Login.Placeholder.password")}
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

                  <Form.Item>
                    <Button
                      className="w-full text-lg rounded-lg"
                      size="lg"
                      type="submit"
                    >
                      {t("Auth.Login.Button")}
                    </Button>

                    <div className="text-sm/5!  text-gray-600 leading-relaxed mt-7">
                      {t("Auth.Privacy.click_login")}{" "}
                      <a
                        href="#"
                        className="text-slate-950! font-sans hover:underline"
                      >
                        {t("Auth.Privacy.terms")}
                      </a>{" "}
                      {t("Auth.Privacy.and")}{" "}
                      <a
                        href="#"
                        className="text-slate-950! font-sans  hover:underline"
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
          </div>
        </div>
      </div>
      <Fqa />
    </>
  );
}
