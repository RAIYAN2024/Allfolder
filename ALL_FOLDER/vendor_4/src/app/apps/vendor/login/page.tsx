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
import { Form, Input } from "antd";
import { LoginFormData, LoginSchema } from "@/validations/login";
import axios from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
export default function Login() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onLogin = async (data: LoginFormData) => {
    const res = await axios.post(
      "http://localhost:4500/api/vendor/login",
      data
    );
    if (res.data.success) {
      Cookies.set("accessToken", res.data?.accessToken);
      router.push("/");
    }
  };
  return (
    <>
      <div className="container mx-auto mt-44 p-2">
        <div className="flex md:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">
                  পাসওয়ার্ড দিয়ে লগইন করুন
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form layout="vertical" onFinish={handleSubmit(onLogin)}>
                  <Form.Item
                    style={{ marginBottom: 14 }}
                    validateStatus={errors.username ? "error" : undefined}
                  >
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Input
                            {...field}
                            size="large"
                            placeholder="ইমেইল/ মোবাইল নম্বর"
                            className="login_input"
                          />
                          {errors.username && (
                            <span className="text-error">
                              {errors.username?.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Item>
                  <Form.Item
                    style={{ marginBottom: 30 }}
                    validateStatus={errors.password ? "error" : undefined}
                  >
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => (
                        <>
                          <Input.Password
                            {...field}
                            size="large"
                            placeholder="পাসওয়ার্ড"
                            className="login_input"
                          />
                          {errors.password && (
                            <span className="text-error">
                              {errors.password?.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button className="w-full rounded-lg text-lg" size="lg">
                      লগইন
                    </Button>
                  </Form.Item>
                </Form>
              </CardContent>
              <CardFooter className="flex-col items-end gap-2 text-sm">
                <span>পাসওয়ার্ড রিসেট করুন</span>
                <span>
                  অ্যাকাউন্ট নেই?{" "}
                  <span className="text-blue-600">সাইন আপ করুন</span>
                </span>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
