"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import { SidebarProviderWrapper } from "@/providers/sidebarProvider";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, Input, InputNumber } from "antd";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductData, productSchema } from "@/lib/schema/ProductSchema";
import { useEffect, useState } from "react";
import clsx from "clsx";
import CategoryCascader from "@/components/cascader";
export default function PublishPage() {
  const t = useTranslations("Product.Publish");
  const {
    control,
    handleSubmit,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = useForm<ProductData>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
    defaultValues: {
      name: { en: "", bn: "" },
      // price: undefined,
      // special_price: undefined,
      category: "",
      // images: [],
    },
  });
  const nameEn = watch("name.en");
  const category = watch("category");
  const [isTooShort, setIsTooShort] = useState(false);
  useEffect(() => {
    const length = nameEn?.trim().length || 0;
    if (length > 0 && length < 10) {
      // trigger("name.en");
      setIsTooShort(true);
    } else {
      setIsTooShort(false);
    }
  }, [nameEn]);
  const onSubmit = (data: ProductData) => {
    console.log(data);
    reset();
  };

  const sampleCategories = [
    {
      id: "1",
      name: "Electronics",
      children: [
        {
          id: "1-1",
          name: "Computers",
          children: [
            { id: "1-1-1", name: "Laptops" },
            { id: "1-1-2", name: "Desktops" },
          ],
        },
        {
          id: "1-2",
          name: "Phones",
          children: [
            { id: "1-2-1", name: "Smartphones" },
            { id: "1-2-2", name: "Feature Phones" },
          ],
        },
      ],
    },
    {
      id: "2",
      name: "Clothing",
      children: [
        {
          id: "2-1",
          name: "Men's",
          children: [
            { id: "2-1-1", name: "Shirts" },
            { id: "2-1-2", name: "Pants" },
          ],
        },
      ],
    },
  ];
  const [value, setValue] = useState<number>(0);
  const handleChange = (newValue: number | null) => {
    if (newValue !== null && newValue > 300) {
      setValue(300);
    } else {
      setValue(newValue ?? 0);
    }
  };

  const handleBlur = () => {
    if (value !== null && value > 300) {
      setValue(300);
    }
  };
  return (
    <>
      <SidebarProviderWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="xl:ml-3 xl:mr-3 md:ml-2 md:mr-2 p-2">
            <div className="breadcrumb mt-2 space-y-1.5 mb-3">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">{t("Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/product/manage">
                        {t("Breadcrumb.manage")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage> {t("Breadcrumb.add")}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-2xl font-semibold"> {t("Breadcrumb.add")}</h1>
            </div>
            <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-12 gap-2">
                <div className="xl:col-span-9 col-span-12">
                  <Card className="border-none shadow-none py-3 gap-1 mb-5">
                    <CardHeader className="px-4">
                      <CardTitle className="text-[21px] font-semibold">
                        {t("Title.basic")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4">
                      <div className="name mb-5">
                        <Form.Item
                          label={t("Label.name")}
                          required
                          style={{ marginBottom: 12 }}
                          validateStatus={
                            errors.name?.en
                              ? "error"
                              : isTooShort
                              ? "warning"
                              : undefined
                          }
                        >
                          <Controller
                            control={control}
                            name="name.en"
                            render={({ field }) => <Input {...field} />}
                          />
                        </Form.Item>

                        <Collapsible className="group/collapsible">
                          <CollapsibleContent>
                            <Form.Item style={{ marginBottom: 12 }}>
                              <Controller
                                control={control}
                                name="name.bn"
                                render={({ field }) => (
                                  <Input
                                    {...field}
                                    showCount
                                    maxLength={255}
                                    addonBefore={<span>Bengali</span>}
                                  />
                                )}
                              />
                            </Form.Item>
                          </CollapsibleContent>
                          <CollapsibleTrigger className="flex items-center gap-0.5 text-xs cursor-pointer space-y-0.5 -mt-1">
                            <span>{t("Button.locale")}</span>
                            <ChevronDown
                              className="group-data-[state=open]/collapsible:rotate-180 "
                              size={17}
                            />
                          </CollapsibleTrigger>
                        </Collapsible>
                        {errors.name?.en ? (
                          <div className="text-sm text-rose-400 mt-1">
                            {errors.name.en.message}
                          </div>
                        ) : isTooShort ? (
                          <div className="text-sm text-[#F6B74D] mt-1">
                            {"at least 10 characters"}
                          </div>
                        ) : null}
                      </div>

                      <div className="category">
                        <Form.Item label={t("Label.category")} required>
                          <Controller
                            control={control}
                            name="category"
                            render={({ field }) => <Input {...field} />}
                          />
                        </Form.Item>
                        {errors.category && (
                          <span className="text-rose-400">
                            {errors.category?.message}
                          </span>
                        )}
                      </div>

                      <div className="">
                        <CategoryCascader />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="shadow-sm border-none sticky bottom-1 py-3 gap-1">
                    <CardContent className="px-4 flex items-end justify-end gap-2">
                      <Button variant="outline" size="sm" type="button">
                        {t("Button.cancel")}
                      </Button>

                      <Button size="sm" type="submit" disabled={!category}>
                        {t("Button.submit")}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Form>
          </div>
        </SidebarInset>
      </SidebarProviderWrapper>
    </>
  );
}
