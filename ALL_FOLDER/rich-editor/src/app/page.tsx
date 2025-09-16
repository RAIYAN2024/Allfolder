import Image from "next/image";
import Tiptap from "./components/rich-text";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

export default function Home() {
  return (
    <>
      <SimpleEditor />
    </>
  );
}
