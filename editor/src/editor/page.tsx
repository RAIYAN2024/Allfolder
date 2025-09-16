"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import FontFamily from "@tiptap/extension-font-family";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import Link from "@tiptap/extension-link";
import { useCallback } from "react";

export default function ResponsiveRichTextEditor() {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      Color,
      FontFamily,
      Link,
      Image,
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: `<p>Start writing...</p>`,
    immediatelyRender: false, // <-- important
  });

  const addImage = useCallback(() => {
    const url = prompt("Enter image URL");
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  return (
    <div className="w-full p-2">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 mb-2 bg-gray-50 p-2 rounded-md overflow-x-auto">
        <button onClick={() => editor?.chain().focus().toggleBold().run()}>
          Bold
        </button>
        <button onClick={() => editor?.chain().focus().toggleItalic().run()}>
          Italic
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          Bullet
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        >
          Ordered
        </button>
        <button onClick={addImage}>Add Image</button>
        <button
          onClick={() => editor?.chain().focus().setColor("#ff0000").run()}
        >
          Red
        </button>
        <button
          onClick={() => editor?.chain().focus().setFontFamily("Arial").run()}
        >
          Arial
        </button>
      </div>

      {/* Editor */}
      <div className="border rounded-md overflow-hidden">
        <EditorContent
          editor={editor}
          className="min-h-[200px] sm:min-h-[250px] md:min-h-[300px] lg:min-h-[400px] p-2"
        />
      </div>
    </div>
  );
}
// {Array.from({ length: 24 }).map((_, index) => (
//     <Card
//       key={index}
//       className="border-none shadow-none rounded-none"
//     >
//       <CardContent className="px-2 space-y-2">
//         <Skeleton className="h-46 w-full rounded-none bg-gray-200" />
//         <Skeleton className="h-6 w-full rounded-none bg-gray-200" />
//       </CardContent>
//     </Card>
//   ))}
