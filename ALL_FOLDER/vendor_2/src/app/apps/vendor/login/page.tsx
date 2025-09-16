"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  loginSchema,
  newPassword,
  type LoginSchema,
  type ForgotPasswordSchema,
  type NewPasswordSchema,
} from "@/lib/schemas/login";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form, Input } from "antd";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import StickyHeader from "@/components/header";
import Features01Page from "@/components/learn";
import { useTranslations } from "next-intl";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";
import { useOtpResend } from "@/hooks/resend";
import { useLoginMutation } from "@/redux/api/authApi";
import { useCookies } from "next-client-cookies";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [login] = useLoginMutation();
  const cookies = useCookies();
  const t = useTranslations("");
  const [tabs, setTabs] = useState<string>("login");
  const [loginServerError, setLoginServerError] = useState<null | string>(null);
  const { timer, isRunning, resendOtp, otpReset } = useOtpResend(60);
  const router = useRouter();
  const {
    handleSubmit,
    control: loginControl,
    reset: loginReset,
    formState: { errors: LoginErrors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onSubmit",
  });
  const {
    handleSubmit: forgotPasswordHandleSubmit,
    control: forgotPasswordControl,
    reset: forgotPasswordReset,
    getValues: forgotPasswordGetValues,
    formState: { errors: ForgotPasswordErrors },
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onSubmit",
  });

  const {
    handleSubmit: newPassHandleSubmit,
    control: newPasswordControl,
    reset: newPasswordReset,
    formState: { errors: newPasswordErrors },
  } = useForm<NewPasswordSchema>({
    resolver: zodResolver(newPassword),
    defaultValues: {
      code: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
  });
  const onLogin = async (data: LoginSchema) => {
    try {
      const res = await login(data).unwrap();
      if (res.success) {
        loginReset();
        setLoginServerError(""); // clear previous error
        setTimeout(() => {
          router.push("/");
        }, 1500);
        cookies.set("token", res?.token);
      }
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      setLoginServerError(err.data?.message || "Something went wrong");
    }
  };
  const onForgotPassword = (data: ForgotPasswordSchema) => {
    console.log(data);
    setTabs("set_pass");
    resendOtp();
  };

  const onNewPassword = (data: NewPasswordSchema) => {
    console.log(data);
    setTabs("login");
  };
  return (
    <>
      <StickyHeader />
      <div className="container mx-auto mt-28 p-2">
        <div className="flex justify-end">
          <div className="max-w-[30rem] w-full">
            <Tabs value={tabs} onValueChange={setTabs}>
              <TabsContent value="login">
                <Card className="border-none shadow-none">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">
                      {t("Vendor.Login.Tabs_1.Title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Form onFinish={handleSubmit(onLogin)}>
                      <Form.Item
                        validateStatus={
                          LoginErrors.username || loginServerError
                            ? "error"
                            : ""
                        }
                        style={{ marginBottom: 12 }}
                      >
                        <Controller
                          name="username"
                          control={loginControl}
                          render={({ field }) => (
                            <>
                              <Input
                                {...field}
                                size="large"
                                aria-label="username"
                                autoComplete="off"
                                placeholder={t(
                                  "Vendor.Login.Tabs_1.Placeholder.username"
                                )}
                                className="mb-1!"
                              />
                              {(LoginErrors.username?.message ||
                                loginServerError) && (
                                <span className="text-red-500 text-[18px]">
                                  {LoginErrors.username?.message
                                    ? t(
                                        `Client_Side_Error.${LoginErrors.username.message}`
                                      )
                                    : loginServerError}
                                </span>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>
                      <Form.Item
                        validateStatus={LoginErrors.password ? "error" : ""}
                        style={{ marginBottom: 25 }}
                      >
                        <Controller
                          name="password"
                          control={loginControl}
                          render={({ field }) => (
                            <>
                              <Input.Password
                                {...field}
                                size="large"
                                aria-label="password"
                                autoComplete="off"
                                placeholder={t(
                                  "Vendor.Login.Tabs_1.Placeholder.password"
                                )}
                                className="mb-1!"
                              />
                              {LoginErrors.password && (
                                <span className="text-[18px] text-rose-400 font-sans">
                                  {t(
                                    `Client_Side_Error.${LoginErrors.password?.message}`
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
                          className="w-full text-[18px] font-sans "
                        >
                          {t("Vendor.Button.login")}
                        </Button>
                      </Form.Item>
                    </Form>
                  </CardContent>
                  <CardFooter className="flex flex-col items-end space-y-2">
                    <div
                      className="text-sm cursor-pointer"
                      onClick={() => {
                        setTabs("forgot_pass");
                        loginReset();
                      }}
                    >
                      {t("Vendor.Login.Tabs_1.Footer.reset")}
                    </div>
                    <Link href="/apps/vendor/signup" className="text-sm ">
                      {t("Vendor.Login.Tabs_1.Footer.create_account")}
                    </Link>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="forgot_pass">
                <Card className="border-none shadow-none">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">
                      {t("Vendor.Login.Tabs_2.Title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Form
                      onFinish={forgotPasswordHandleSubmit(onForgotPassword)}
                    >
                      <Form.Item
                        style={{ marginBottom: 30 }}
                        validateStatus={
                          ForgotPasswordErrors.email ? "error" : ""
                        }
                      >
                        <Controller
                          control={forgotPasswordControl}
                          name="email"
                          render={({ field }) => (
                            <>
                              <Input size="large" {...field} />
                              {ForgotPasswordErrors.email && (
                                <span className="text-[18px] text-rose-400 font-sans">
                                  {t(
                                    `Client_Side_Error.${ForgotPasswordErrors.email?.message}`
                                  )}
                                </span>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>
                      <Form.Item>
                        <Button
                          className="w-full text-[18px] gap-0"
                          size="lg"
                          disabled={isRunning}
                        >
                          {t("Vendor.Button.send_email")}
                          <span className="ml-1.5 text-[18px] font-sans inline-block w-[40px] text-center">
                            {isRunning ? (
                              `(${timer}s)`
                            ) : (
                              <span className="invisible">(00)</span>
                            )}
                          </span>
                        </Button>
                      </Form.Item>
                      <Form.Item>
                        <Button
                          type="button"
                          className="w-full text-[18px]"
                          size="lg"
                          variant="outline"
                          onClick={() => {
                            setTabs("login");
                            forgotPasswordReset();
                            otpReset();
                          }}
                        >
                          {t("Vendor.Button.back")}
                        </Button>
                      </Form.Item>
                    </Form>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="set_pass">
                <Card className="border-none shadow-none">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">
                      {t("Vendor.Login.Tabs_3.Title")}
                    </CardTitle>
                    <CardDescription className="text-center leading-relaxed px-7.5">
                      <p>
                        {t("Vendor.Login.Tabs_3.Description.send")}{" "}
                        <strong className="text-slate-950 breck-all">
                          {forgotPasswordGetValues("email")}
                        </strong>
                      </p>
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <Form onFinish={newPassHandleSubmit(onNewPassword)}>
                      <Form.Item
                        style={{ marginBottom: 30 }}
                        validateStatus={newPasswordErrors.code ? "error" : ""}
                      >
                        <Controller
                          name="code"
                          control={newPasswordControl}
                          render={({ field }) => (
                            <>
                              <Input
                                {...field}
                                size="large"
                                placeholder={t(
                                  "Vendor.Login.Tabs_3.Placeholder.code"
                                )}
                              />
                              {newPasswordErrors.code && (
                                <span className="text-[18px] text-rose-400 font-sans">
                                  {t(
                                    `Client_Side_Error.${newPasswordErrors.code?.message}`
                                  )}
                                </span>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>
                      <Form.Item
                        style={{ marginBottom: 15 }}
                        validateStatus={
                          newPasswordErrors.password ? "error" : ""
                        }
                      >
                        <Controller
                          name="password"
                          control={newPasswordControl}
                          render={({ field }) => (
                            <>
                              <Input.Password
                                {...field}
                                size="large"
                                placeholder={t(
                                  "Vendor.Login.Tabs_3.Placeholder.password"
                                )}
                              />
                              {newPasswordErrors.password && (
                                <span className="text-[18px] text-rose-400 font-sans">
                                  {t(
                                    `Client_Side_Error.${newPasswordErrors.password?.message}`
                                  )}
                                </span>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>

                      <Form.Item
                        style={{ marginBottom: 30 }}
                        validateStatus={
                          newPasswordErrors.confirmPassword ? "error" : ""
                        }
                      >
                        <Controller
                          name="confirmPassword"
                          control={newPasswordControl}
                          render={({ field }) => (
                            <>
                              <Input.Password
                                {...field}
                                size="large"
                                placeholder={t(
                                  "Vendor.Login.Tabs_3.Placeholder.cpassword"
                                )}
                              />
                              {newPasswordErrors.confirmPassword && (
                                <span className="text-[18px] text-rose-400 font-sans">
                                  {t(
                                    `Client_Side_Error.${newPasswordErrors.confirmPassword?.message}`
                                  )}
                                </span>
                              )}
                            </>
                          )}
                        />
                      </Form.Item>

                      <Form.Item>
                        <div className="flex gap-2">
                          <Button>{t("Vendor.Button.next")}</Button>
                          <Button
                            variant="outline"
                            type="button"
                            onClick={() => {
                              setTabs("forgot_pass");
                              newPasswordReset();
                            }}
                          >
                            {t("Vendor.Button.back")}
                          </Button>
                        </div>
                      </Form.Item>
                    </Form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        <Features01Page />
      </div>
    </>
  );
}
