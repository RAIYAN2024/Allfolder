"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginFormData, LoginSchema } from "@/validations/login";
import { Form, Input } from "antd";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useLoginMutation } from "@/redux/services/authApi";
import { useTranslations } from "next-intl";
import AuthHeader from "@/components/auth-header";
export default function Login() {
  const [serverError, setServerError] = useState("");
  const t = useTranslations("");
  const [login] = useLoginMutation();
  const router = useRouter();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    mode: "onSubmit",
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
        Cookies.set("accessToken", res.accessToken);
        setServerError("");
        reset();
        setTimeout(() => {
          router.push("/");
        }, 400);
      }
    } catch (error: any) {
      setServerError(error.data?.messageKey);
    }
    console.log(serverError);
  };
  return (
    <>
      <AuthHeader />
      <div className="container mx-auto mt-44 p-2">
        <div className="flex md:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">
                  {t("Vendor.Login.Title")}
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
                        <Input
                          aria-label="email"
                          size="large"
                          placeholder={t("Vendor.Login.Placeholder.username")}
                          {...field}
                          className="auth_input"
                        />
                      )}
                    />
                    {(errors.username || serverError) && (
                      <span className="text-lg text-red-500">
                        {errors.username
                          ? t(
                              `Error.Login.Validation.${errors.username?.message}`
                            )
                          : t(`Error.Login.ServerError.${serverError}`)}
                      </span>
                    )}
                  </Form.Item>
                  <Form.Item
                    style={{ marginBottom: 35 }}
                    validateStatus={errors.password ? "error" : ""}
                  >
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => (
                        <Input.Password
                          autoComplete="off"
                          aria-label="password"
                          size="large"
                          placeholder={t("Vendor.Login.Placeholder.password")}
                          {...field}
                          className="auth_input"
                        />
                      )}
                    />
                    {errors.password && (
                      <div className="text-error">
                        {t(`Error.Login.Validation.${errors.password.message}`)}
                      </div>
                    )}
                  </Form.Item>
                  <Form.Item>
                    <Button
                      size="lg"
                      type="submit"
                      className="text-lg w-full rounded-lg"
                    >
                      {t("Vendor.Login.Button")}
                    </Button>
                  </Form.Item>
                </Form>
              </CardContent>
              <CardFooter className="flex flex-col  gap-2 items-end text-sm">
                {/* <div className="text-sm font-sans cursor-pointer">
                  পাসওয়ার্ড ভুলে গেছেন?
                </div>
                <div className="text-sm font-sans cursor-pointer">
                  এখানে রেজিস্টার করুন
                </div> */}

                <p className="font-sans">
                  <a href="/forgot-password">পাসওয়ার্ড রিসেট করুন</a>
                </p>
                <p className="whitespace-nowrap">
                  <span className="text-gray-700 font-sans">
                    আপনার কোনো অ্যাকাউন্ট নেই?
                  </span>{" "}
                  <a href="/signup" className="font-sans">
                    সাইন আপ করুন
                  </a>
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
