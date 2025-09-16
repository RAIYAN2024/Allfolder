"use client";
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
import { useTranslations } from "next-intl";
import Link from "next/link";

import { Form, Input, Upload } from "antd";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { PublishFormData } from "@/validations/publish";
import { zodResolver } from "@hookform/resolvers/zod";
import { publishSchema } from "@/validations/publish";
import { Controller, useForm } from "react-hook-form";
import { beforeUpload } from "@/media/beforeUpload";
import Image from "next/image";
import clsx from "clsx";
import type { UploadFile } from "antd/es/upload/interface";
import { useSearchParams } from "next/navigation";
import DataSelect from "@/components/data-select";
import Select from "@/components/select-custom";
import { useEffect, useRef, useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import SidebarWrapperProvider from "@/providers/SidebarWrapperProvider";
const { Dragger } = Upload;

// 🔹 helper to convert file → base64 preview
// const getBase64 = (file: RcFile): Promise<string> =>
//   new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result as string);
//     reader.onerror = (error) => reject(error);
//   });

export default function Publish() {
  const t = useTranslations("");
  const searchParams = useSearchParams();
  const product_id = searchParams?.get("spm");
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [selectedValue, setSelectedValue] = useState<string>("");
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PublishFormData>({
    shouldFocusError: false,
    mode: "onChange",
    resolver: zodResolver(publishSchema),
    defaultValues: {
      name: {
        en: "",
        bn: "",
      },
      description: "Product Description",
      price: 100,
      stock: 100,
      variants: ["Variant 1", "Variant 2"],
      brand: [],
      Images: [],
    },
  });

  const onSubmit = (data: PublishFormData) => {
    console.log(data);
  };

  // State to track if action bar is intersecting with footer
  const [isActionBarIntersecting, setIsActionBarIntersecting] = useState(false);
  const actionBarRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const actionBarElement = actionBarRef.current;
    const footerElement = footerRef.current;

    if (!actionBarElement || !footerElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActionBarIntersecting(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -10px 0px", // Adjust as needed
      }
    );

    observer.observe(footerElement);

    return () => {
      if (footerElement) {
        observer.unobserve(footerElement);
      }
    };
  }, []);
  return (
    <>
      <SidebarWrapperProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="breadcrumb space-y-2.5 mt-2.5 mb-2.5">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/">{t("Product.Publish.Breacrumb.home")}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/apps/product/manage">
                      {t("Product.Publish.Breacrumb.manage")}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    {t("Product.Publish.Breacrumb.add")}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="text-2xl font-semibold">
              {t("Product.Publish.Breacrumb.add")}
            </h1>
          </div>
          <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-12 gap-2">
              <div className="xl:col-span-9 col-span-12">
                <Card className="py-3 gap-0 mb-5">
                  <CardHeader className="px-4">
                    <CardTitle className="text-[21px] font-[500]">
                      {t("Product.Publish.Title.basic_info")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4">
                    <div className="name">
                      <Form.Item
                        label={t("Product.Publish.Label.name")}
                        required
                        style={{ marginBottom: 10 }}
                        validateStatus={errors.name?.en ? "error" : "success"}
                        htmlFor="name-en"
                      >
                        <Controller
                          name="name.en"
                          control={control}
                          render={({ field }) => (
                            <>
                              <Input
                                {...field}
                                id="name-en"
                                autoComplete="off"
                                maxLength={255}
                                showCount
                                placeholder={t(
                                  "Product.Publish.Placeholder.name"
                                )}
                              />
                            </>
                          )}
                        />
                      </Form.Item>
                      <div className="bn mb-8">
                        <Collapsible className="group/collapsible">
                          <CollapsibleContent>
                            <Form.Item style={{ marginBottom: 10 }}>
                              <Controller
                                name="name.bn"
                                control={control}
                                render={({ field }) => (
                                  <>
                                    <Input
                                      {...field}
                                      aria-label="Bengali"
                                      autoComplete="off"
                                      maxLength={255}
                                      showCount
                                      addonBefore={<span>Bengali</span>}
                                      placeholder={t(
                                        "Product.Publish.Placeholder.name"
                                      )}
                                    />
                                  </>
                                )}
                              />
                            </Form.Item>
                          </CollapsibleContent>

                          <CollapsibleTrigger className="flex items-center gap-0.5 text-xs cursor-pointer whitespace-nowrap align-middle">
                            <span>
                              {t("Product.Publish.Button.toggle_language")}
                            </span>
                            <ChevronDown className="group-data-[state=open]/collapsible:rotate-180 size-4 mt-0.5" />
                          </CollapsibleTrigger>
                        </Collapsible>
                        {errors.name?.en && (
                          <div className="text-[#E64A4A] text-sm">
                            {t(
                              `Validations.Publish.${errors.name?.en.message}`
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="media">
                      <Controller
                        name="Images"
                        control={control}
                        render={({ field }) => {
                          const { value: fileList, onChange } = field;
                          // handle fileList changes
                          const handleChange = ({
                            fileList: newList,
                          }: {
                            fileList: UploadFile[];
                          }) => {
                            // revoke previews for removed files
                            fileList.forEach((file) => {
                              const stillExists = newList.find(
                                (f) => f.uid === file.uid
                              );
                              if (!stillExists && file.preview) {
                                URL.revokeObjectURL(file.preview as string);
                              }
                            });

                            // assign fresh previews
                            const updatedList = newList.map((file) => {
                              if (
                                !file.url &&
                                !file.preview &&
                                file.originFileObj
                              ) {
                                file.preview = URL.createObjectURL(
                                  file.originFileObj as File
                                );
                              }
                              return file;
                            });

                            onChange(updatedList);
                          };

                          return (
                            <div>
                              <Dragger
                                id="images"
                                multiple
                                fileList={fileList}
                                maxCount={8}
                                showUploadList={false}
                                onChange={handleChange}
                                beforeUpload={(file) =>
                                  beforeUpload(file as any, fileList)
                                }
                                openFileDialogOnClick={
                                  fileList.length >= 8 ? false : true
                                }
                                style={{
                                  width: "100%",
                                  border: errors?.Images
                                    ? "1px dashed #E64A4A"
                                    : "none",
                                  borderRadius: "10px",
                                  background: errors?.Images
                                    ? "#FDE7E7"
                                    : "#F5F8FD",
                                }}
                              >
                                <div className="flex flex-wrap gap-1">
                                  {/* Render previews */}
                                  {fileList?.map((file, index: number) => (
                                    <div
                                      key={index}
                                      className="relative size-15 border rounded-md flex justify-center items-center  group"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <Image
                                        src={
                                          (file.url || file.preview) as string
                                        }
                                        alt={file.name}
                                        width={60}
                                        height={60}
                                        className=""
                                      />

                                      {/* Remove button (hidden by default, shown on hover) */}
                                      <div className="absolute w-full h-full bg-[#000]! rounded-md opacity-0 group-hover:opacity-65! flex justify-center items-center cursor-default">
                                        <button
                                          type="button"
                                          className="text-white cursor-pointer"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            if (file.preview) {
                                              URL.revokeObjectURL(
                                                file.preview as string
                                              );
                                            }
                                            const filtered = fileList.filter(
                                              (_, i) => i !== index
                                            );
                                            onChange(filtered);
                                          }}
                                        >
                                          <Trash2 size={18} />
                                        </button>
                                      </div>
                                      {/* <button
                                        aria-label="Remove"
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (file.preview) {
                                            URL.revokeObjectURL(
                                              file.preview as string
                                            );
                                          }
                                          const filtered = fileList.filter(
                                            (_, i) => i !== index
                                          );
                                          onChange(filtered);
                                        }}
                                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center shadow hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                      >
                                        ×
                                      </button> */}
                                    </div>
                                  ))}
                                  <div
                                    aria-label="add"
                                    className={clsx(
                                      "size-15 border border-[#858b9b] rounded-md flex justify-center items-center border-dashed",
                                      fileList?.length >= 8 ? "hidden" : ""
                                    )}
                                  >
                                    <Plus
                                      size={35}
                                      className="text-[#858b9b]"
                                    />
                                  </div>
                                </div>
                              </Dragger>
                              {errors.Images && (
                                <span className="text-[#E64A4A] text-sm">
                                  {t(
                                    `Validations.Publish.${errors.Images.message}`
                                  )}
                                </span>
                              )}
                            </div>
                          );
                        }}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="py-3 mb-5 gap-0">
                  <CardHeader className="px-4">
                    <CardTitle className="text-[21px] font-[500]">
                      {t("Product.Publish.Title.specification")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4">
                    <div className="flex lg:flex-row flex-col gap-5">
                      <div className="xl:flex-1">
                        <Form.Item
                          label="Brand"
                          required
                          validateStatus={
                            errors.brand?.message ? "error" : "success"
                          }
                        >
                          <Controller
                            name="brand"
                            control={control}
                            render={({ field }) => (
                              <>
                                <DataSelect
                                  placeholder="Select"
                                  value={field.value}
                                  onChange={field.onChange}
                                  validateStatus={
                                    errors.brand?.message ? "error" : "success"
                                  }
                                  options={[
                                    { value: "Apple", label: "Apple" },
                                    { value: "Samsung", label: "Samsung" },
                                    { value: "Xiaomi", label: "Xiaomi" },
                                    { value: "OnePlus", label: "OnePlus" },
                                    { value: "Oppo", label: "Oppo" },
                                    { value: "Vivo", label: "Vivo" },
                                    { value: "Realme", label: "Realme" },
                                    { value: "Huawei", label: "Huawei" },
                                    { value: "Honor", label: "Honor" },
                                    { value: "Sony", label: "Sony" },
                                    { value: "LG", label: "LG" },
                                    { value: "Motorola", label: "Motorola" },
                                    { value: "Nokia", label: "Nokia" },
                                    { value: "Asus", label: "Asus" },
                                    { value: "Lenovo", label: "Lenovo" },
                                    { value: "Google", label: "Google" },
                                    { value: "HTC", label: "HTC" },
                                    {
                                      value: "BlackBerry",
                                      label: "BlackBerry",
                                    },
                                    { value: "Alcatel", label: "Alcatel" },
                                    { value: "Meizu", label: "Meizu" },
                                    { value: "ZTE", label: "ZTE" },
                                    {
                                      value: "Panasonic",
                                      label: "Panasonic",
                                    },
                                    { value: "Sharp", label: "Sharp" },
                                    { value: "Micromax", label: "Micromax" },
                                    { value: "Lava", label: "Lava" },
                                    { value: "Infinix", label: "Infinix" },
                                    { value: "Tecno", label: "Tecno" },
                                    { value: "Itel", label: "Itel" },
                                    { value: "Coolpad", label: "Coolpad" },
                                    { value: "Gionee", label: "Gionee" },
                                    { value: "Oukitel", label: "Oukitel" },
                                    { value: "Ulefone", label: "Ulefone" },
                                    { value: "Doogee", label: "Doogee" },
                                    { value: "Cubot", label: "Cubot" },
                                    { value: "Homtom", label: "Homtom" },
                                    { value: "Elephone", label: "Elephone" },
                                    {
                                      value: "Blackview",
                                      label: "Blackview",
                                    },
                                    { value: "Maze", label: "Maze" },
                                    { value: "Vernee", label: "Vernee" },
                                    { value: "Leagoo", label: "Leagoo" },
                                    { value: "Bluboo", label: "Bluboo" },
                                    { value: "UMIDIGI", label: "UMIDIGI" },
                                    { value: "Doogee", label: "Doogee" },
                                    { value: "Nomu", label: "Nomu" },
                                    { value: "VKworld", label: "VKworld" },
                                    { value: "KingZone", label: "KingZone" },
                                    {
                                      value: "Oppo Reno",
                                      label: "Oppo Reno",
                                    },
                                    {
                                      value: "Samsung Galaxy",
                                      label: "Samsung Galaxy",
                                    },
                                    { value: "iPhone", label: "iPhone" },
                                    {
                                      value:
                                        "iPhoneeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
                                      label:
                                        "iPhoneeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
                                    },
                                  ]}
                                />
                              </>
                            )}
                          />
                        </Form.Item>
                      </div>
                      <div className="xl:flex-1 ">
                        <Form.Item label="Screen Size">
                          <Select
                            allowClear={true}
                            searchable={true}
                            onChange={setSelectedValue}
                            value={selectedValue}
                            mode="single"
                            maxDisplayedItems={80}
                            options={[
                              { value: "Apple", label: "Apple" },
                              { value: "Samsung", label: "Samsung" },
                              { value: "Xiaomi", label: "Xiaomi" },
                              { value: "OnePlus", label: "OnePlus" },
                              { value: "Oppo", label: "Oppo" },
                              { value: "Vivo", label: "Vivo" },
                              { value: "Realme", label: "Realme" },
                              { value: "Huawei", label: "Huawei" },
                              { value: "Honor", label: "Honor" },
                              { value: "Sony", label: "Sony" },
                              { value: "LG", label: "LG" },
                              { value: "Motorola", label: "Motorola" },
                              { value: "Nokia", label: "Nokia" },
                              { value: "Asus", label: "Asus" },
                              { value: "Lenovo", label: "Lenovo" },
                              { value: "Google", label: "Google" },
                              { value: "HTC", label: "HTC" },
                              { value: "BlackBerry", label: "BlackBerry" },
                              { value: "Alcatel", label: "Alcatel" },
                              { value: "Meizu", label: "Meizu" },
                              { value: "ZTE", label: "ZTE" },
                              { value: "Panasonic", label: "Panasonic" },
                              { value: "Sharp", label: "Sharp" },
                              { value: "Micromax", label: "Micromax" },
                              { value: "Lava", label: "Lava" },
                              { value: "Infinix", label: "Infinix" },
                              { value: "Tecno", label: "Tecno" },
                              { value: "Itel", label: "Itel" },
                              { value: "Coolpad", label: "Coolpad" },
                              { value: "Gionee", label: "Gionee" },
                              { value: "Oukitel", label: "Oukitel" },
                              { value: "Ulefone", label: "Ulefone" },
                              { value: "Doogee", label: "Doogee" },
                              { value: "Cubot", label: "Cubot" },
                              { value: "Homtom", label: "Homtom" },
                              { value: "Elephone", label: "Elephone" },
                              { value: "Blackview", label: "Blackview" },
                              { value: "Maze", label: "Maze" },
                              { value: "Vernee", label: "Vernee" },
                              { value: "Leagoo", label: "Leagoo" },
                              { value: "Bluboo", label: "Bluboo" },
                              { value: "UMIDIGI", label: "UMIDIGI" },
                              { value: "Doogee", label: "Doogee" },
                              { value: "Nomu", label: "Nomu" },
                              { value: "VKworld", label: "VKworld" },
                              { value: "KingZone", label: "KingZone" },
                              { value: "Oppo Reno", label: "Oppo Reno" },
                              {
                                value: "Samsung Galaxy",
                                label: "Samsung Galaxy",
                              },
                              { value: "iPhone", label: "iPhone" },
                            ]}
                          />
                        </Form.Item>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="py-3 mb-5 gap-0">
                  <CardHeader className="px-4">
                    <CardTitle className="text-[21px] font-[500]">
                      {t("Product.Publish.Title.price_variant")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4"></CardContent>
                </Card>

                <Card className="py-3 mb-5 gap-0">
                  <CardHeader className="px-4">
                    <CardTitle className="text-[21px] font-[500]">
                      {t("Product.Publish.Title.description")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4"></CardContent>
                </Card>

                <Card className="py-3 mb-5 gap-0">
                  <CardHeader className="px-4">
                    <CardTitle className="text-[21px] font-[500]">
                      {t("Product.Publish.Title.shipping")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4"></CardContent>
                </Card>

                {/* Footer element to observe */}
                <div
                  ref={footerRef}
                  className="h-px w-full"
                  aria-hidden="true"
                />

                <Card
                  ref={actionBarRef}
                  className={clsx(
                    "py-4 mb-5 sticky bottom-0 shadow",
                    isActionBarIntersecting
                      ? "border-red-500"
                      : "border-red-100"
                  )}
                >
                  <CardContent className="px-4">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        type="button"
                        className={clsx(product_id ? "" : "hidden")}
                      >
                        {t("Product.Publish.Button.cancel")}
                      </Button>
                      <Button size="sm">
                        {t("Product.Publish.Button.submit")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Form>
        </SidebarInset>
      </SidebarWrapperProvider>
    </>
  );
}
