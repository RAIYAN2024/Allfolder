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
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Form, Input } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AuthFaq from "@/components/auth-faq";
export default function Signup() {
  const t = useTranslations("");
  const [tabs, setTabs] = useState<string>("email");
  return (
    <>
      <AuthHeader />
      <div className="container mx-auto mt-36 p-2">
        <div className="flex lg:justify-end justify-center">
          <div className="max-w-[30rem] w-full">
            <Tabs value={tabs} onValueChange={setTabs}>
              <TabsContent value="email">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">
                      {t("Auth.Signup.Tabs_1.Title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Form>
                      <Form.Item>
                        <Input
                          className="text-lg!"
                          placeholder={t(
                            "Auth.Signup.Tabs_1.Placeholder.email"
                          )}
                        />
                      </Form.Item>
                      <Form.Item>
                        <Button className="w-full text-lg rounded-lg" size="lg">
                          {t("Auth.Signup.Tabs_1.Button")}
                        </Button>

                        <div className="text-sm/5!  text-gray-600 leading-relaxed mt-7">
                          {t("Auth.Privacy.click_login")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-semibold hover:underline"
                          >
                            {t("Auth.Privacy.terms")}
                          </a>{" "}
                          {t("Auth.Privacy.and")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-semibold hover:underline"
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
                      <Link
                        href="/apps/vendor/login"
                        className="text-slate-950!"
                      >
                        {t("Auth.Signup.Tabs_1.Footer.link")}
                      </Link>
                    </p>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* <Accordion
          type="single"
          collapsible
          className="w-full"
          //   defaultValue="item-1"
        >
          <AccordionItem
            value="item-1"
            className="bg-white rounded-md border-none!"
          >
            <AccordionTrigger className="px-4 cursor-pointer! hover:no-underline!">
              Sign up with a Email
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance px-4">
              <p>
                Our flagship product combines cutting-edge technology with sleek
                design. Built with premium materials, it offers unparalleled
                performance and reliability.
              </p>
              <p>
                Key features include advanced processing capabilities, and an
                intuitive user interface designed for both beginners and
                experts.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Shipping Details</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                We offer worldwide shipping through trusted courier partners.
                Standard delivery takes 3-5 business days, while express
                shipping ensures delivery within 1-2 business days.
              </p>
              <p>
                All orders are carefully packaged and fully insured. Track your
                shipment in real-time through our dedicated tracking portal.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Return Policy</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                We stand behind our products with a comprehensive 30-day return
                policy. If you&apos;re not completely satisfied, simply return
                the item in its original condition.
              </p>
              <p>
                Our hassle-free return process includes free return shipping and
                full refunds processed within 48 hours of receiving the returned
                item.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion> */}
      </div>

      <AuthFaq />
    </>
  );
}
