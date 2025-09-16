"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form, Input } from "antd";
import { useTranslations } from "next-intl";
interface PasswordPageProps {
  setTabs: (tab: string) => void;
}
export default function PasswordPage({ setTabs }: PasswordPageProps) {
  const t = useTranslations("Vendor");
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold font-sans">
            {t("Password.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form>
            <Form.Item style={{ marginBottom: 18 }}>
              <Input
                size="large"
                placeholder={t("Password.Placeholder.code")}
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 18 }}>
              <Input.Password
                size="large"
                placeholder={t("Password.Placeholder.password")}
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 35 }}>
              <Input.Password
                size="large"
                placeholder={t("Password.Placeholder.cpassword")}
              />
            </Form.Item>

            <Form.Item>
              <Button className="w-full text-[18px]" size="lg">
                {t("Password.Button.change")}
              </Button>
            </Form.Item>

            <Form.Item>
              <Button
                className="w-full text-[18px]"
                size="lg"
                variant="outline"
                type="button"
                onClick={() => setTabs("reset")}
              >
                {t("Password.Button.back")}
              </Button>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
