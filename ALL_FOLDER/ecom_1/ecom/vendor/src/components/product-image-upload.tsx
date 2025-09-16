"use client";

import clsx from "clsx";
import { Plus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { message } from "antd";

interface ImageUploaderProps {
  value?: (File | string)[];
  onChange?: (files: (File | string)[]) => void;
  hasError?: boolean;
}

const MAX_IMAGES = 8;
const MIN_WIDTH = 330;
const MIN_HEIGHT = 330;
const MAX_WIDTH = 5000;
const MAX_HEIGHT = 5000;
const MAX_SIZE_MB = 3;

const ImageUploader = ({
  value = [],
  onChange,
  hasError,
}: ImageUploaderProps) => {
  const [errors, setErrors] = useState<string[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasError && containerRef.current) {
      containerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [hasError]);

  const validateImage = async (file: File): Promise<string | null> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        const { width, height } = img;
        if (width < MIN_WIDTH || height < MIN_HEIGHT) {
          messageApi.error("ছবির ফাইলটি 330x330 এর চেয়ে কম হতে পারে না");
          resolve("❌ Image too small");
        } else if (width > MAX_WIDTH || height > MAX_HEIGHT) {
          resolve("❌ Image too large");
        } else if (file.size > MAX_SIZE_MB * 1024 * 1024) {
          resolve("❌ File too big");
        } else {
          resolve(null);
        }
      };
      img.onerror = () => resolve("❌ Invalid image file");
    });
  };

  const isDuplicate = (file: File) => {
    return value.some((item) => {
      if (typeof item === "string") return false;
      return item.name === file.name && item.size === file.size;
    });
  };

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const newErrors: string[] = [];
      const validFiles: File[] = [];

      for (const file of acceptedFiles) {
        if (value.length + validFiles.length >= MAX_IMAGES) {
          newErrors.push("❌ Only 8 images allowed.");
          break;
        }
        if (isDuplicate(file)) {
          messageApi.error("একই ছবিগুলি বারবার নির্বাচন করবেন না");
          continue;
        }
        const error = await validateImage(file);
        if (error) newErrors.push(error);
        else validFiles.push(file);
      }

      setErrors(newErrors);
      if (onChange) onChange([...value, ...validFiles]);
    },
    [value, onChange]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: true,
    noClick: true,
  });

  const removeImage = (index: number) => {
    const updated = value.filter((_, i) => i !== index);
    onChange?.(updated);
  };

  return (
    <div ref={containerRef} className="w-full">
      {contextHolder}
      <div
        {...getRootProps()}
        onClick={() => value.length < MAX_IMAGES && open()}
        className={clsx(
          "rounded-lg p-4 flex flex-wrap gap-2 cursor-pointer transition-all",
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : hasError
            ? "border border-dashed border-red-400 bg-[#FDE7E7]"
            : "bg-slate-100"
        )}
      >
        <input {...getInputProps()} />
        {value.map((item, index) => {
          const isFile = typeof item !== "string";
          const preview = isFile ? URL.createObjectURL(item as File) : item;

          return (
            <div
              key={index}
              onClick={(e) => e.stopPropagation()}
              className="relative group"
            >
              <div className="absolute inset-0 flex items-center justify-center size-15 rounded-md bg-black/60 text-white opacity-0 group-hover:opacity-100 transition">
                <Trash2 size={18} onClick={() => removeImage(index)} />
              </div>
              <img src={preview} alt="" className="size-15 rounded" />
            </div>
          );
        })}
        {value.length < MAX_IMAGES && (
          <div className="size-15 flex items-center justify-center rounded-md border-slate-400 border border-dashed">
            <Plus />
          </div>
        )}
      </div>

      {errors.length > 0 && (
        <ul className="mt-4 text-sm text-red-500 space-y-1">
          {errors.map((err, idx) => (
            <li key={idx}>{err}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ImageUploader;
