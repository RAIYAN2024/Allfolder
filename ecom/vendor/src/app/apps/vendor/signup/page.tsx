"use client";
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
import { Tabs } from "@/components/ui/tabs";
import { useResendCountdown } from "@/hooks/useResendCountdown";
import { TabsContent } from "@radix-ui/react-tabs";
import { Form, Input, message } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
} from "react-hook-form";
import { SignupForm, SignupSchema } from "@/validations/signup";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useSendOTPMutation,
  useSignupMutation,
  useVerifyOTPMutation,
} from "@/redux/services/authApi";
import { MessageInstance } from "antd/es/message/interface";
import AuthSection from "@/components/auth-section";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
export default function Signup() {
  const [tabs, setTabs] = useState<string>("send_otp");
  const { isResend, countdown, start, reset } = useResendCountdown(60);
  const [messageApi, contextHolder] = message.useMessage(); // hook
  const methods = useForm<SignupForm>({
    mode: "onChange",
    // reValidateMode: "onSubmit",
    resolver: zodResolver(SignupSchema),
    shouldFocusError: false,
    defaultValues: {
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      storeName: {
        en: "",
        bn: "",
      },
      name: "",
      otp_code: "",
    },
  });
  return (
    <>
      {contextHolder}
      <AuthHeader />
      <div className="container mx-auto md:mt-36 mt-10 p-2 lg:px-30 ">
        <div className="flex lg:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <FormProvider {...methods}>
              <Tabs value={tabs} onValueChange={setTabs}>
                <TabsContent value="send_otp">
                  <SendOtp
                    setTabs={setTabs}
                    isResend={isResend}
                    start={start}
                    countdown={countdown}
                  />
                </TabsContent>
                <TabsContent value="verify_otp">
                  <VerifyOtp
                    setTabs={setTabs}
                    start={start}
                    countdown={countdown}
                    isResend={isResend}
                    messageApi={messageApi}
                  />
                </TabsContent>

                <TabsContent value="shop_info">
                  <ShopInfo setTabs={setTabs} messageApi={messageApi} />
                </TabsContent>
              </Tabs>
            </FormProvider>
          </div>
        </div>
      </div>
      <AuthSection />
    </>
  );
}

interface SendOtpProps {
  setTabs: (tabs: string) => void;
  isResend: boolean;
  start: () => void;
  countdown: number;
}

function SendOtp({ setTabs, isResend, start, countdown }: SendOtpProps) {
  const t = useTranslations("");
  const [serverError, setServerError] = useState<string>("");
  const [sendOTP] = useSendOTPMutation();
  const {
    control,
    trigger,
    getValues,
    formState: { errors },
  } = useFormContext<SignupForm>();
  const onSend = async () => {
    const isValid = await trigger("email");
    const email = getValues("email");
    if (!isValid) return;
    try {
      const res = await sendOTP({ email }).unwrap();
      if (res.success) {
        setServerError("");
        setTabs("verify_otp");
        start();
      }
    } catch (error: any) {
      setServerError(error?.data?.code);
    }
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {t("Auth.Signup.Tabs_1.Title")}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Form layout="vertical" onFinish={onSend}>
            <Form.Item
              validateStatus={errors.email?.message ? "error" : "success"}
            >
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      aria-label="email"
                      id="email"
                      autoComplete="on"
                      className="text-lg! mb-2!"
                      placeholder={t("Auth.Signup.Tabs_1.Placeholder.email")}
                      onBlur={async () => {
                        await trigger("email");
                      }}
                    />
                    {(errors.email?.message || serverError) && (
                      <p className="auth_error">
                        {errors.email?.message
                          ? t(`Validations.Signup.${errors.email?.message}`)
                          : t(`ServerError.${serverError}`)}
                      </p>
                    )}
                  </>
                )}
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: 0 }}>
              <Button
                className="text-lg  w-full tabular-nums gap-0"
                size="lg"
                disabled={!isResend}
              >
                {t("Auth.Signup.Tabs_1.Button")}
                <span className="tabular-nums">
                  {!isResend ? <>({countdown}s)</> : <></>}
                </span>
              </Button>

              <div className="text-sm/5!  text-gray-600 leading-relaxed mt-4">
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
            </Form.Item>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          <p className="text-sm">
            <span className="text-gray-600">
              {t("Auth.Signup.Tabs_1.Footer.have_account")}{" "}
            </span>
            <Link href="/apps/vendor/login" className="text-slate-950!">
              {t("Auth.Signup.Tabs_1.Footer.link")}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </>
  );
}

interface VerifyOtpProps {
  setTabs: (tabs: string) => void;
  start: () => void;
  countdown: number;
  isResend: boolean;
  messageApi: MessageInstance;
}
function VerifyOtp({
  setTabs,
  start,
  countdown,
  isResend,
  messageApi,
}: VerifyOtpProps) {
  const [VerifyOtp] = useVerifyOTPMutation();
  const t = useTranslations("");
  const {
    control,
    watch,
    trigger,
    resetField,
    getValues,
    formState: { errors },
  } = useFormContext<SignupForm>();
  const email = watch("email");
  const otp_code = getValues("otp_code");
  const onVerify = async () => {
    const isValid = await trigger(["otp_code", "password", "confirmPassword"]);
    if (!isValid) return;
    try {
      const res = await VerifyOtp({
        email,
        otp_code: Number(otp_code),
      }).unwrap();
      if (res.success) {
        setTabs("shop_info");
      }
    } catch (error: any) {
      messageApi.error(error?.data?.code);
    }
  };
  const handleBack = () => {
    setTabs("send_otp");
    resetField("password", { defaultValue: "" });
    resetField("confirmPassword", { defaultValue: "" });
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {t("Auth.Signup.Tabs_2.Title")}
          </CardTitle>
          <CardDescription className="text-center mt-3">
            <p className=" text-sm sm:text-lg text-gray-600  tabular-nums">
              {t("Auth.Signup.Tabs_2.Description.sent_to")}{" "}
              <span className="font-bold text-slate-950">{email}</span>{" "}
              {t("Auth.Signup.Tabs_2.Description.sent_email")}
            </p>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={onVerify}>
            <Form.Item
              style={{ marginBottom: 0 }}
              validateStatus={errors.otp_code?.message ? "error" : "success"}
            >
              <Controller
                name="otp_code"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      value={field.value} // controlled value
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const onlyDigits = e.target.value.replace(/\D/g, ""); // allow only numbers
                        field.onChange(onlyDigits); // update form state
                      }}
                      aria-label="otp"
                      id="otp"
                      autoComplete="off"
                      className="text-lg!"
                      placeholder={t("Auth.Signup.Tabs_2.Placeholder.otp")}
                      maxLength={6}
                    />
                  </>
                )}
              />
            </Form.Item>
            <div className="text-center py-6">
              <span className="text-sm text-gray-600">
                {t("Auth.Signup.Tabs_2.Description.not_receive")}{" "}
              </span>
              {isResend ? (
                <button
                  className="text-[16px] text-[#1F74FF] cursor-pointer leading-relaxed"
                  onClick={() => start()}
                >
                  {t("Auth.Signup.Tabs_2.Button.send")}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={start}
                  disabled={!isResend}
                  className="inline-flex text-[#1F74FF] cursor-pointer items-center justify-center gap-0.5 max-w-full text-[16px] tabular-nums"
                >
                  <span>{t("Auth.Signup.Tabs_2.Button.resend")}</span>
                  <span>({countdown}s)</span>
                </button>
              )}
            </div>
            <Form.Item>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <>
                    <Input.Password
                      {...field}
                      aria-label="new_password"
                      id="new_password"
                      autoComplete="new-password"
                      className="text-lg! mb-2"
                      placeholder={t("Auth.Signup.Tabs_2.Placeholder.new_pass")}
                      onBlur={() => {
                        trigger("password");
                      }}
                    />

                    {errors.password && (
                      <span className="auth_error">
                        {t(`Validations.Signup.${errors.password.message}`)}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>
            <Form.Item>
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field }) => (
                  <>
                    <Input.Password
                      {...field}
                      aria-label="confirm_password"
                      id="confirm_password"
                      autoComplete="new-password"
                      className="text-lg! mb-2"
                      placeholder={t("Auth.Signup.Tabs_2.Placeholder.c_pass")}
                      onBlur={() => {
                        trigger("confirmPassword");
                      }}
                    />

                    {errors.confirmPassword && (
                      <span className="auth_error">
                        {t(
                          `Validations.Signup.${errors.confirmPassword.message}`
                        )}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 0 }}>
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button className="flex-1">
                  {t("Auth.Signup.Tabs_2.Button.next")}
                </Button>

                <Button
                  variant="outline"
                  className="flex-1"
                  type="button"
                  onClick={handleBack}
                >
                  {t("Auth.Signup.Tabs_2.Button.back")}
                </Button>
              </div>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}

interface ShopInfoProps {
  setTabs: (tabs: string) => void;
  messageApi: MessageInstance;
}
function ShopInfo({ setTabs, messageApi }: ShopInfoProps) {
  const [Signup] = useSignupMutation();
  const t = useTranslations("");
  const router = useRouter();
  const {
    control,
    handleSubmit,
    watch,
    trigger,
    resetField,
    getValues,
    reset,
    formState: { errors },
  } = useFormContext<SignupForm>();
  const onSubmit = async (data: SignupForm) => {
    try {
      const res = await Signup(data).unwrap();
      if (res.success) {
        messageApi.success("Success");
        reset();
        Cookies.set("accessToken", res.accessToken);
        setTimeout(() => {
          router.push("/");
        }, 500);
      }
    } catch (error: any) {
      messageApi.error(t(`ServerError.${error?.data?.code}`));
    }
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {t("Auth.Signup.Tabs_3.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
            <Form.Item>
              <Controller
                name="storeName.en"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      aria-label="shop_name"
                      autoComplete="on"
                      className="text-lg!"
                      maxLength={50}
                      showCount
                      placeholder={t(
                        "Auth.Signup.Tabs_3.Placeholder.shop_name"
                      )}
                    />
                  </>
                )}
              />
            </Form.Item>
            <Form.Item>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      aria-label="phone"
                      autoComplete="on"
                      {...field}
                      value={field.value} // controlled value
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const onlyDigits = e.target.value.replace(/\D/g, ""); // allow only numbers
                        field.onChange(onlyDigits); // update form state
                      }}
                      className="text-lg!"
                      maxLength={11}
                      placeholder={t("Auth.Signup.Tabs_3.Placeholder.phone")}
                    />
                  </>
                )}
              />
            </Form.Item>
            <Form.Item>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      aria-label="full_name"
                      autoComplete="on"
                      {...field}
                      className="text-lg!"
                      placeholder={t(
                        "Auth.Signup.Tabs_3.Placeholder.full_name"
                      )}
                    />
                  </>
                )}
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 0 }}>
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button className="flex-1">
                  {t("Auth.Signup.Tabs_3.Button.next")}
                </Button>

                <Button
                  variant="outline"
                  className="flex-1"
                  type="button"
                  onClick={() => setTabs("verify_otp")}
                >
                  {t("Auth.Signup.Tabs_3.Button.back")}
                </Button>
              </div>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
