"use client";
import { AppSidebar } from "@/components/app-sidebar";
import ImageUploader from "@/components/product-image-upload";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import NumericInputWithUnit from "@/components/ui/number";
import { SidebarInset } from "@/components/ui/sidebar";
import SidbearProviderWrapper from "@/providers/SidebarProviderWrapper";
import { Form, Input } from "antd";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductFormData, ProductSchema } from "@/lib/schemas/productSchema";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useScrollToError } from "@/hooks/useScrollToError";

export default function PublishPage() {
  const t = useTranslations("Product");
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(ProductSchema),
    shouldFocusError: false,
    mode: "onChange",
    defaultValues: {
      name: { en: "", bn: "" },
      category: "",
      brand: "",
      images: [],
    },
  });

  // Refs to scroll into view
  const fieldRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Helper to register field ref
  const registerFieldRef = (name: string) => (el: HTMLDivElement | null) => {
    fieldRefs.current[name] = el;
  };

  // Auto scroll to first error
  useScrollToError(errors, fieldRefs);
  // const imageUploaderRef = useRef<HTMLDivElement>(null);
  // useEffect(() => {
  //   if (errors.images && imageUploaderRef.current) {
  //     setTimeout(() => {
  //       imageUploaderRef.current?.scrollIntoView({
  //         behavior: "smooth",
  //         block: "center",
  //       });
  //     }, 100); // Delay ensures DOM is rendered
  //   }
  // }, [errors.images]);
  const onSubmit = (data: ProductFormData) => {};
  return (
    <>
      <SidbearProviderWrapper>
        <AppSidebar />
        <SidebarInset>
          <div className="md:ml-4 md:mr-4 p-2">
            <div className="breadcrumb mt-2.5 mb-4 space-y-2.5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">{t("Publish.Breadcrumb.home")}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/product/manage">
                        {t("Publish.Breadcrumb.manage")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Publish.Breadcrumb.add")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="font-semibold text-2xl">
                {t("Publish.Breadcrumb.add")}
              </h1>
            </div>
            <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-12 gap-2">
                <div className="xl:col-span-9 col-span-12">
                  <Card className="py-3 gap-1 mb-5">
                    <CardHeader className="px-4">
                      <CardTitle className="text-[21px] font-[500]">
                        {t("Publish.Title.basic")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4">
                      <div
                        className="name mb-5"
                        ref={registerFieldRef("name.en")}
                      >
                        <Form.Item
                          label={t("Publish.Label.name")}
                          required
                          style={{ marginBottom: 12 }}
                          validateStatus={errors.name ? "error" : ""}
                        >
                          <Controller
                            name="name.en"
                            control={control}
                            render={({ field }) => (
                              <>
                                <Input
                                  {...field}
                                  showCount
                                  maxLength={255}
                                  placeholder={t("Publish.Placeholder.name")}
                                />
                              </>
                            )}
                          />
                        </Form.Item>

                        <Collapsible className="group/collapsible">
                          <CollapsibleContent>
                            <Form.Item
                              aria-label="bn-BD"
                              style={{ marginBottom: 12 }}
                            >
                              <Input
                                showCount
                                maxLength={255}
                                addonBefore={<span>Bengali</span>}
                                placeholder={t("Publish.Placeholder.name")}
                              />
                            </Form.Item>
                          </CollapsibleContent>
                          <CollapsibleTrigger className="flex items-center text-xs cursor-pointer">
                            <span>{t("Publish.Button.locale_change")}</span>
                            <ChevronDown
                              size={15}
                              className="group-data-[state=open]/collapsible:rotate-180"
                            />
                          </CollapsibleTrigger>
                        </Collapsible>
                        {errors.name && (
                          <span className="text-red-500">
                            {errors.name.en?.message}
                          </span>
                        )}
                      </div>
                      <div className="image" ref={registerFieldRef("images")}>
                        <Form.Item
                          label={t("Publish.Label.images")}
                          required
                          validateStatus={errors.images ? "error" : ""}
                        >
                          <Controller
                            name="images"
                            control={control}
                            render={({ field }) => (
                              <>
                                <ImageUploader
                                  {...field}
                                  hasError={!!errors.images}
                                />
                                {errors.images && (
                                  <span className="text-red-500">
                                    {errors.images?.message}
                                  </span>
                                )}
                              </>
                            )}
                          />
                        </Form.Item>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="py-3 gap-1 mb-5">
                    <CardHeader className="px-4">
                      <CardTitle className="text-[21px] font-[500]">
                        {t("Publish.Title.specification")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent
                      className="px-4"
                      ref={registerFieldRef("brand")}
                    >
                      <div className="brand">
                        <Form.Item validateStatus={errors.brand ? "error" : ""}>
                          <Controller
                            name="brand"
                            control={control}
                            render={({ field }) => (
                              <>
                                <Input {...field} />
                                {errors.brand && (
                                  <span className="text-red-500">
                                    {errors.brand?.message}
                                  </span>
                                )}
                              </>
                            )}
                          />
                        </Form.Item>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="py-3 gap-1 mb-5">
                    <CardHeader className="px-4">
                      <CardTitle className="text-[21px] font-[500]">
                        {t("Publish.Title.price")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4"></CardContent>
                  </Card>

                  <Card className="py-3 gap-1 mb-5">
                    <CardHeader className="px-4">
                      <CardTitle className="text-[21px] font-[500]">
                        {t("Publish.Title.description")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4"></CardContent>
                  </Card>

                  <Card className="py-3 gap-1 mb-5">
                    <CardHeader className="px-4">
                      <CardTitle className="text-[21px] font-[500]">
                        {t("Publish.Title.shipping")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4">
                      <NumericInputWithUnit />
                    </CardContent>
                  </Card>

                  <Card className="py-3 gap-1 sticky bottom-1 shadow-sm ">
                    <CardContent className="px-4 flex justify-end gap-3">
                      <Button variant="outline" size="sm" type="button">
                        {t("Publish.Button.cancel")}
                      </Button>

                      <Button size="sm" type="submit">
                        {t("Publish.Button.submit")}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Form>
          </div>
        </SidebarInset>
      </SidbearProviderWrapper>
    </>
  );
}
