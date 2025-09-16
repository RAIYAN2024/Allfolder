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
interface ResetPageProps {
  setTabs: (tab: string) => void;
}
export default function ResetPage({ setTabs }: ResetPageProps) {
  const t = useTranslations("Vendor");

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold font-sans">
            {t("Reset.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={() => setTabs("password")}>
            <Form.Item style={{ marginBottom: 30 }}>
              <Input size="large" placeholder={t("Reset.Placeholder.email")} />
            </Form.Item>

            <Form.Item>
              <Button className="w-full text-[18px]" size="lg">
                {t("Reset.Button.send")}
              </Button>
            </Form.Item>

            <Form.Item>
              <Button
                className="w-full text-[18px]"
                size="lg"
                variant="outline"
                type="button"
                onClick={() => setTabs("login")}
              >
                {t("Reset.Button.back")}
              </Button>
            </Form.Item>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
