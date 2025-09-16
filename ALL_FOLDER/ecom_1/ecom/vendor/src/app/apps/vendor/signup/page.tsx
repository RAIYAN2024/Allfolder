"use client";
import {
  useForm,
  Controller,
  FormProvider,
  useFormContext,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import StickyHeader from "@/components/header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Form, Input } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { SignupFormData, SignupSchema } from "@/lib/schemas/signupSchema";
import { useSignupMutation } from "@/redux/api/authApi";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [tabs, setTabs] = useState<string>("email");
  const methods = useForm<SignupFormData>({
    resolver: zodResolver(SignupSchema),
    mode: "onChange",
    reValidateMode: "onBlur",
    defaultValues: {
      email: "",
      otp: "",
      password: "",
      cpassword: "",
      store_name: { en: "", bn: "" },
      vendor_name: "",
      mobile: "",
    },
  });

  return (
    <>
      <StickyHeader />
      <div className="container mx-auto mt-20 p-2">
        <div className="flex md:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <FormProvider {...methods}>
              <Tabs value={tabs} onValueChange={setTabs}>
                <TabsContent value="email">
                  <EmailSend setTabs={setTabs} />
                </TabsContent>
                <TabsContent value="verify">
                  <VerifyOTP setTabs={setTabs} />
                </TabsContent>
                <TabsContent value="store_name">
                  <StoreInfo setTabs={setTabs} />
                </TabsContent>
              </Tabs>
            </FormProvider>
          </div>
        </div>
      </div>
    </>
  );
}

interface TabsProps {
  setTabs: (value: string) => void;
}

function EmailSend({ setTabs }: TabsProps) {
  const t = useTranslations("Vendor");
  const {
    control,
    getValues,
    trigger,
    formState: { errors },
  } = useFormContext<SignupFormData>();
  const onSubmit = async (data: SignupFormData) => {
    const isValid = await trigger("email");
    if (!isValid) return;
    setTabs("verify");
    console.log(getValues("email"));
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold font-sans">
            {t("Signup.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form onFinish={onSubmit}>
            <Form.Item validateStatus={errors.email ? "error" : ""}>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t("Signup.Placeholder.email")}
                    />
                    {errors.email && (
                      <span className="text-[18px] text-red-400">
                        {errors.email?.message}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item>
              <Button className="w-full text-[18px]" size="lg" type="submit">
                {t("Signup.Button.verify")}
              </Button>
            </Form.Item>
          </Form>
          <div className="text-center space-y-2">
            <Link href="/apps/vendor/login" className="text-sm  px-5">
              {t("Signup.Footer.login")}
            </Link>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function VerifyOTP({ setTabs }: TabsProps) {
  const t = useTranslations("Vendor");
  const {
    watch,
    control,
    trigger,
    formState: { errors },
  } = useFormContext<SignupFormData>();
  const email = watch("email");
  const onSubmit = async (data: SignupFormData) => {
    const isValid = await trigger(["otp", "password", "cpassword"]);
    if (!isValid) return;
    setTabs("store_name");
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold font-sans">
            {t("Signup.VerifyOTP.Title")}
          </CardTitle>
        </CardHeader>
        <CardDescription className="">
          <div className="text-center px-4">
            <p className="text-[18px] text-gray-600">
              {t("Signup.VerifyOTP.Description.sent_to")}{" "}
              <span className="font-medium">{email}</span>
              <span className="font-medium">
                {" "}
                {t("Signup.VerifyOTP.Description.sent_email")}
              </span>
            </p>
          </div>
        </CardDescription>
        <CardContent>
          <Form onFinish={onSubmit}>
            <Form.Item>
              <Controller
                name="otp"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t("Signup.VerifyOTP.Placeholder.code")}
                    />
                    {errors.otp && (
                      <span className="text-[18px] text-red-400">
                        {errors.otp?.message}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>
            {/* Resend Code */}
            <div className="text-center mb-6">
              <span className="text-sm text-gray-600">
                {t("Signup.VerifyOTP.Description.not_receive")}{" "}
              </span>
              <button
                type="button"
                className="text-sm text-blue-600 font-medium cursor-pointer"
              >
                {t("Signup.VerifyOTP.Button.send")}
              </button>
            </div>
            <Form.Item style={{ marginBottom: 15 }}>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <>
                    <Input.Password
                      {...field}
                      size="large"
                      placeholder={t("Signup.VerifyOTP.Placeholder.password")}
                    />
                    {errors.password && (
                      <span className="text-[18px] text-red-400">
                        {errors.password?.message}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>

            <Form.Item>
              <Controller
                name="cpassword"
                control={control}
                render={({ field }) => (
                  <>
                    <Input.Password
                      {...field}
                      size="large"
                      placeholder={t("Signup.VerifyOTP.Placeholder.cpassword")}
                    />

                    {errors.cpassword && (
                      <span className="text-[18px] text-red-400">
                        {errors.cpassword?.message}
                      </span>
                    )}
                  </>
                )}
              />
            </Form.Item>
            <Form.Item>
              <div className="flex space-x-3 pt-2">
                <Button className="flex-1 text-md">
                  {t("Signup.VerifyOTP.Button.next")}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setTabs("email")}
                  className="flex-1"
                >
                  {t("Signup.VerifyOTP.Button.back")}
                </Button>
              </div>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}

function StoreInfo({ setTabs }: TabsProps) {
  const t = useTranslations("Vendor");
  const {
    control,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = useFormContext<SignupFormData>();
  const [signup] = useSignupMutation();
  const router = useRouter();
  const onSubmit = async (data: SignupFormData) => {
    const isValid = await trigger(["store_name", "mobile", "vendor_name"]);
    if (!isValid) return;
    const res = await signup(data).unwrap();
    if (res.success) {
      reset();
      setTimeout(() => {
        router.push("/apps/vendor/login");
      }, 2500);
    }
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold font-sans">
            {t("Signup.StoreInfo.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form onFinish={handleSubmit(onSubmit)}>
            <Form.Item>
              <Controller
                name="store_name.en"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t("Signup.StoreInfo.Placeholder.store_name")}
                      showCount
                      maxLength={50}
                    />
                  </>
                )}
              />
            </Form.Item>
            <Form.Item>
              <Controller
                name="mobile"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t("Signup.StoreInfo.Placeholder.mobile")}
                    />
                  </>
                )}
              />
            </Form.Item>

            <Form.Item>
              <Controller
                name="vendor_name"
                control={control}
                render={({ field }) => (
                  <>
                    <Input
                      {...field}
                      size="large"
                      placeholder={t(
                        "Signup.StoreInfo.Placeholder.vendor_name"
                      )}
                    />
                  </>
                )}
              />
            </Form.Item>
            <Form.Item>
              <div className="flex space-x-3 pt-2">
                <Button className="flex-1 text-md">
                  {t("Signup.StoreInfo.Button.next")}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setTabs("verify")}
                  className="flex-1"
                >
                  {t("Signup.StoreInfo.Button.back")}
                </Button>
              </div>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
