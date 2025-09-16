import { useEffect } from "react";
import { FieldErrors, FieldValues } from "react-hook-form";

function flattenErrors(errors: FieldErrors): string[] {
  const keys: string[] = [];

  const traverse = (obj: any, path: string[] = []) => {
    for (const key in obj) {
      const value = obj[key];
      const newPath = [...path, key];

      if (value?.message || typeof value !== "object") {
        keys.push(newPath.join("."));
      } else {
        traverse(value, newPath);
      }
    }
  };

  traverse(errors);
  return keys;
}

export function useScrollToError<T extends FieldValues>(
  errors: FieldErrors<T>,
  fieldRefs: React.MutableRefObject<Record<string, HTMLElement | null>>
) {
  useEffect(() => {
    const flatKeys = flattenErrors(errors);
    if (flatKeys.length === 0) return;

    const firstKey = flatKeys[0];
    const el = fieldRefs.current[firstKey];
    if (el) {
      //   setTimeout(() => {
      //     el.scrollIntoView({ behavior: "smooth", block: "center" });
      //   }, 300);
      setTimeout(() => {
        const elementTop = el.getBoundingClientRect().top + window.pageYOffset;
        const offset = 500; // Adjust this if you have sticky header height
        window.scrollTo({
          top: elementTop - offset,
          behavior: "smooth",
        });
        console.log("Scrolling to error field:", firstKey, el);
        console.log("Element offsetTop:", el.offsetTop);
      }, 300);
    }
  }, [errors]);
}
