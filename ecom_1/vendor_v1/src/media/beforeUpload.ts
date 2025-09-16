import { Upload, message } from "antd";
// // import type { RcFile, UploadFile } from "antd/es/upload/interface";
// // Antd Upload requires returning boolean | Promise<void | boolean | string>
// export const beforeUpload = async (
//   file: File,
//   fileList: File[]
// ): Promise<boolean | typeof Upload.LIST_IGNORE> => {
//   try {
//     // 1. Only images
//     if (!file.type.startsWith("image/")) {
//       throw new Error("Only image files are allowed!");
//     }

//     // 2. Max 8 images (including current file)
//     if (fileList.length >= 8) {
//       throw new Error("You can upload a maximum of 8 images.");
//     }

//     // 3. File size <= 6MB
//     const isLt6M = file.size / 1024 / 1024 < 6;
//     if (!isLt6M) {
//       throw new Error("Image must be smaller than 6MB!");
//     }

//     // 4. Dimension check
//     const dimensions = await new Promise<{ width: number; height: number }>(
//       (resolve, reject) => {
//         const img = new Image();
//         img.src = URL.createObjectURL(file);
//         img.onload = () => {
//           resolve({ width: img.width, height: img.height });
//           URL.revokeObjectURL(img.src);
//         };
//         img.onerror = () =>
//           reject(new Error("Could not load image for validation"));
//       }
//     );

//     if (
//       dimensions.width < 330 ||
//       dimensions.height < 330 ||
//       dimensions.width > 6500 ||
//       dimensions.height > 6500
//     ) {
//       throw new Error(
//         "Image dimensions must be between 330x330 and 6500x6500 pixels."
//       );
//     }

//     // 5. Obscene image placeholder (backend moderation service should check this)
//     console.log("⚠️ Reminder: Obscene images are strictly prohibited.");

//     // If everything passes → block auto-upload (manual control)
//     return false;
//   } catch (err) {
//     const msg = err instanceof Error ? err.message : "File upload failed";
//     console.log(msg);
//     // message.error(msg);
//     return Upload.LIST_IGNORE; // stop upload
//   }
// };
import type { RcFile, UploadFile } from "antd/es/upload/interface";

export const beforeUpload = (
  file: RcFile,
  currentList: UploadFile[]
): Promise<boolean | typeof Upload.LIST_IGNORE> => {
  return new Promise((resolve) => {
    try {
      if (!file.type.startsWith("image/"))
        throw new Error("Only images allowed");
      if (currentList.length >= 8)
        throw new Error("You can upload max 8 images");
      if (file.size / 1024 / 1024 > 6) throw new Error("Image must be < 6MB");

      const isDuplicate = currentList.some(
        (f) => f.name === file.name && f.size === file.size
      );
      if (isDuplicate) throw new Error("You have already selected this image");

      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        if (
          img.width < 330 ||
          img.height < 330 ||
          img.width > 6500 ||
          img.height > 6500
        ) {
          message.error("Image dimensions must be 330x330 → 6500x6500 px");
          resolve(Upload.LIST_IGNORE);
        } else {
          resolve(true);
        }
        URL.revokeObjectURL(img.src);
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      message.error(msg);
      resolve(Upload.LIST_IGNORE);
    }
  });
};
