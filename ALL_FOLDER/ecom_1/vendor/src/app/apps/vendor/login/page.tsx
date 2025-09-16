"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, Input, message } from "antd";
import { Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface LoginFormValues {
  username: string;
  password: string;
}

export default function LoginPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [messageApi, contextHolder] = message.useMessage();
  const onSubmit = async (values: LoginFormValues) => {
    try {
      setLoading(true);
      // Replace with your actual login API call
      const response = await fetch("http://localhost:4200/api/vendor/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.ok) {
        messageApi.success("Login successful");
        setTimeout(() => {
          router.push("/");
        }, 3000);
      } else {
        messageApi.error(data.message || "Login failed");
      }
    } catch (error) {
      message.error("An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto mt-20 p-2">
      {contextHolder}
      <div className="flex justify-center md:justify-end">
        <div className="max-w-[30rem] w-full">
          <Card className="border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-2xl">Login with Password</CardTitle>
            </CardHeader>
            <CardContent>
              <Form
                form={form}
                layout="vertical"
                onFinish={onSubmit}
                autoComplete="off"
              >
                <Form.Item
                  name="username"
                  label="Email"
                  rules={[
                    { required: true, message: "Please input your email!" },
                    { type: "email", message: "Please enter a valid email" },
                  ]}
                >
                  <Input
                    prefix={<Mail className="text-gray-400" size={16} />}
                    size="large"
                    placeholder="Enter your email"
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  label="Password"
                  rules={[
                    { required: true, message: "Please input your password!" },
                    {
                      min: 6,
                      message: "Password must be at least 6 characters",
                    },
                  ]}
                >
                  <Input.Password
                    prefix={<Lock className="text-gray-400" size={16} />}
                    size="large"
                    placeholder="Enter your password"
                  />
                </Form.Item>

                <Form.Item>
                  <Button className="w-full" size="lg" type="submit">
                    {loading ? "Logging in..." : "Login"}
                  </Button>
                </Form.Item>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
