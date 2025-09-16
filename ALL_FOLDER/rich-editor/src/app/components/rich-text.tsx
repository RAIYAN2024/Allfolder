"use client";
import "tiptap-extension-resizable-image/styles.css";
import React, { useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { ResizableImage } from "tiptap-extension-resizable-image";

export default function RichTextEditor() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ inline: false }),
      ResizableImage.configure({}),
    ],
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "focus:outline-none",
      },
    },
    content: `
      <p>Try resizing this image:</p>

    `,
  });

  // Trigger file input dialog
  const onAddImageClick = () => {
    fileInputRef.current?.click();
  };

  // Handle selected file from file input
  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      return;
    }

    const file = files[0];
    const reader = new FileReader();

    reader.onload = () => {
      const base64 = reader.result as string;
      editor?.chain().focus().setImage({ src: base64 }).run();
    };

    reader.readAsDataURL(file);

    // Clear the input so the same file can be uploaded again if needed
    event.target.value = "";
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={onFileChange}
        className="hidden"
      />

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => editor?.chain().focus().toggleBold().run()}
          className={`px-3 py-1 border rounded ${
            editor?.isActive("bold") ? "bg-gray-300" : "bg-white"
          }`}
          type="button"
        >
          Bold
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          className={`px-3 py-1 border rounded ${
            editor?.isActive("italic") ? "bg-gray-300" : "bg-white"
          }`}
          type="button"
        >
          Italic
        </button>
        <button
          onClick={onAddImageClick}
          className="px-3 py-1 border rounded bg-white"
          type="button"
        >
          Upload Image
        </button>
      </div>

      <EditorContent
        editor={editor}
        className="border rounded p-4 min-h-[300px] prose max-w-full"
      />
    </div>
  );
}
