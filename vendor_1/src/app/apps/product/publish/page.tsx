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
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, Input } from "antd";
import { Controller, useForm } from "react-hook-form";
import { ProductFormData, ProductSchema } from "@/validations/product";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Publish() {
  const t = useTranslations("Product");
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>({
    mode: "onSubmit",
    shouldFocusError: false,
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      name: { en: "", bn: "" },
      price: 0,
      category: "",
      package_content: "",
    },
  });
  const formWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Object.keys(errors).length > 0 && formWrapperRef.current) {
      const firstErrorFieldName = Object.keys(errors)[0];

      // Ant Design doesn't set the `name` attr unless we pass it ourselves
      const errorElement =
        formWrapperRef.current.querySelector<HTMLInputElement>(
          `[name="${firstErrorFieldName}"], [name="${firstErrorFieldName.replace(
            ".",
            "\\."
          )}"]`
        );

      if (errorElement) {
        // Wait a tick to ensure DOM is updated before scrolling
        setTimeout(() => {
          errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
          errorElement.focus();
        }, 0);
      }
    }
  }, [errors]);

  const onPublish = (data: ProductFormData) => {};
  return (
    <>
      <SidebarProvider>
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
            <div className="form-wrapper" ref={formWrapperRef}>
              <Form layout="vertical" onFinish={handleSubmit(onPublish)}>
                <div className="grid grid-cols-12 gap-2">
                  <div className="xl:col-span-9 col-span-12">
                    <Card className="gap-1 py-4 mb-5">
                      <CardHeader className="px-5">
                        <CardTitle className="text-xl font-[500]">
                          {t("Publish.Title.basic")}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="px-5">
                        <div className="name">
                          <Form.Item
                            style={{ marginBottom: 10 }}
                            label={t("Publish.Label.name")}
                            required
                            validateStatus={errors?.name?.en ? "error" : ""}
                          >
                            <Controller
                              name="name.en"
                              control={control}
                              render={({ field }) => (
                                <Input
                                  {...field}
                                  name={field.name}
                                  showCount
                                  maxLength={255}
                                  placeholder={t("Publish.Placeholder.name")}
                                />
                              )}
                            />
                          </Form.Item>
                          <Collapsible className="group/collapsible">
                            <CollapsibleContent>
                              <Form.Item
                                style={{ marginBottom: 8 }}
                                validateStatus={errors?.name?.bn ? "error" : ""}
                              >
                                <Controller
                                  name="name.bn"
                                  control={control}
                                  render={({ field }) => (
                                    <Input
                                      {...field}
                                      showCount
                                      maxLength={255}
                                      placeholder={t(
                                        "Publish.Placeholder.name"
                                      )}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </CollapsibleContent>
                            <CollapsibleTrigger className="flex items-center gap-0.5 text-xs cursor-pointer select-none">
                              <span>{t("Publish.Button.locale")}</span>
                              <ChevronDown
                                size={17}
                                className="group-data-[state=open]/collapsible:rotate-180"
                              />
                            </CollapsibleTrigger>
                            {errors?.name?.en && (
                              <span className="publish-error-text">
                                {errors.name.en.message}
                              </span>
                            )}
                          </Collapsible>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="gap-1 py-4 mb-5">
                      <CardHeader className="px-5">
                        <CardTitle className="text-xl font-[500]">
                          {t("Publish.Title.specification")}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="px-5"></CardContent>
                    </Card>

                    <Card className="gap-1 py-4 mb-5">
                      <CardHeader className="px-5">
                        <CardTitle className="text-xl font-[500]">
                          {t("Publish.Title.price")}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="px-5"></CardContent>
                    </Card>

                    <Card className="gap-1 py-4 mb-5">
                      <CardHeader className="px-5">
                        <CardTitle className="text-xl font-[500]">
                          {t("Publish.Title.description")}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="px-5">
                        <div className="content">
                          <Form.Item
                            label={t("Publish.Label.package_content")}
                            required
                            validateStatus={
                              errors?.package_content ? "error" : ""
                            }
                          >
                            <Controller
                              name="package_content"
                              control={control}
                              render={({ field }) => (
                                <>
                                  <Input {...field} />
                                  {errors?.package_content && (
                                    <span className="publish-error-text">
                                      {errors.package_content.message}
                                    </span>
                                  )}
                                </>
                              )}
                            />
                          </Form.Item>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="gap-1 py-4 mb-5">
                      <CardHeader className="px-5">
                        <CardTitle className="text-xl font-[500]">
                          {t("Publish.Title.shipping")}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="px-5"></CardContent>
                    </Card>

                    <Card className="gap-1 py-4 mb-5 sticky bottom-1">
                      <CardContent className="px-5 flex justify-end items-end gap-2">
                        <Button size="sm" variant="outline" type="button">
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
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
