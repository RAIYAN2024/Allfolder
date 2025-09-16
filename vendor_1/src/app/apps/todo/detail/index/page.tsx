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
import { Radio, Upload } from "antd";
import { Plus, UploadIcon } from "lucide-react";
import Link from "next/link";
const { Dragger } = Upload;
export default function Todo() {
  return (
    <>
      <div className="container mx-auto p-2">
        <div className="breadcrumb mt-2 5 mb-3 space-y-2 5">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink asChild>
                  <Link href="/">বাড়ির পাতা</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  পেমেন্ট পেতে ব্যাংক তথ্য যাচাই করুন!
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-2xl font-semibold">
            পেমেন্ট পেতে ব্যাংক তথ্য যাচাই করুন!
          </h1>
        </div>
        <Card className="gap-0">
          <CardHeader className="px-4">
            <CardTitle className="text-2xl font-bold">বিক্রেতার ধরন</CardTitle>
          </CardHeader>
          <CardContent className="px-4">
            <Radio.Group defaultValue={1}>
              <Radio value={1}>ব্যক্তিগত</Radio>
              <Radio value={2}>কর্পোরেট</Radio>
            </Radio.Group>
            <div className="">
              <Dragger
                style={{
                  border: "none !important",
                  backgroundColor: "#F5F8FD",
                }}
                showUploadList={false}
                accept="image/*"
                beforeUpload={() => false}
                id="upload"
              >
                <div className="size-15 border flex justify-center rounded-lg items-center border-dashed border-slate-500">
                  <Plus size={35} />
                </div>
              </Dragger>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
