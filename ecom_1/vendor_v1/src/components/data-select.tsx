"use client";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  size,
} from "@floating-ui/react";
import { cn } from "@/lib/utils";
import { ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
export interface Option {
  value: string;
  label: string;
}
interface MultiSelectProps {
  options?: Option[];
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  disabled?: boolean;
  validateStatus?: "success" | "error" | "warning" | undefined;
}
export default function DataSelect(props: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [searchText, setSearchText] = useState("");
  const search_ref = useRef<HTMLInputElement>(null);
  // floating-ui setup
  const { refs, floatingStyles } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: [
      offset(5),
      flip(),
      shift({ padding: 8 }),
      size({
        apply({ rects, elements }) {
          Object.assign(elements.floating.style, {
            minWidth: `${rects.reference.width}px`,
            maxWidth: "400px",
          });
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
    placement: "bottom-start",
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const refEl = refs.reference.current;
      const floatEl = refs.floating.current;

      if (
        floatEl instanceof HTMLElement &&
        refEl instanceof HTMLElement &&
        !floatEl.contains(event.target as Node) &&
        !refEl.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchText("");
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isOpen, refs]);

  const toggleOption = (val: string) => {
    props.onChange?.([val]);
    setIsOpen(false);
    setSearchText("");
    // if (!props.onChange || !props.value) return;

    // if (props.value.includes(val)) {
    //   props.onChange(props.value.filter((v) => v !== val));
    // } else {
    //   props.onChange([val]);
    //   setIsOpen(false);
    // }
  };

  //   const filteredOptions = (props.options ?? []).filter((opt) =>
  //     opt.label
  //       .toLowerCase()
  //       .includes(search_ref.current?.value.toLowerCase() ?? "")
  //   );
  const handleRemove = (val: string) => {
    props.onChange?.(props.value?.filter((v) => v !== val) ?? []);
    search_ref.current?.focus();
  };
  // Filter options based on search query
  const filteredOptions = props.options?.filter((option) =>
    option.label.toLowerCase().includes(searchText.toLowerCase())
  );
  const [Focus, setFocus] = useState(false);
  return (
    <>
      <div
        className={cn(
          "border rounded-md h-8.5  relative select-none",
          props.validateStatus === "error" && "border-red-400"
        )}
        onClick={() => {
          if (!isOpen) {
            setIsOpen(true);
            requestAnimationFrame(() => {
              search_ref.current?.focus();
            });
          } else {
            // dropdown already open → just refocus input
            requestAnimationFrame(() => {
              search_ref.current?.focus();
            });
          }
        }}
        ref={(node) => {
          refs.setReference(node);
          if (triggerRef.current !== node) {
            triggerRef.current = node;
          }
        }}
      >
        <div className="px-2 relative group">
          <div className="pr-6 py-1">
            <span
              className={cn(
                "absolute w-auto bg-white line-clamp-1 ",
                Focus && "hidden",
                filteredOptions?.length === 0 && "hidden"
              )}
            >
              {props.value?.toString()}
            </span>
            <input
              type="text"
              aria-valuetext={props.value?.toString()}
              className={cn("w-full outline-none", !isOpen && "hidden")}
              ref={search_ref}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={
                props.value?.length ? props.value.toString() : props.placeholder
              }
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
              value={searchText}
              // autoFocus
            />
          </div>
          <div
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen((prev) => {
                const next = !prev;
                if (next) {
                  // just opened → focus search
                  search_ref.current?.focus();
                } else {
                  // just closed → blur search (optional)
                  search_ref.current?.blur();
                }
                return next;
              });
            }}
            className="btn-icon "
          >
            <ChevronDown
              size={20}
              className={cn(
                "duration-300 absolute top-4.5 right-2 -translate-y-1/2 cursor-pointer text-gray-500",
                isOpen && "rotate-180"
              )}
            />
            <X
              onClick={(e) => {
                e.stopPropagation();
                handleRemove(props.value?.[0] ?? "");
              }}
              size={16}
              className={cn(
                "absolute top-4.5 right-2 -translate-y-1/2 cursor-default text-white bg-[#858B9C] rounded-full",
                "hidden group-hover:block",
                isOpen && "hidden!",
                props.value?.length && "hidden",
                !props.value?.length && "hidden!"
              )}
            />
          </div>
        </div>
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          onClick={(e) => {
            e.stopPropagation();
          }}
          className={cn(
            "absolute w-full border-[1px] duration-300 rounded-md bg-white select-none shadow-lg max-h-56 overflow-y-auto z-50 [&&::-webkit-scrollbar]:w-2 [&&::-webkit-scrollbar-thumb]:bg-[#ddd] [&&::-webkit-scrollbar-thumb]:rounded-md",
            isOpen && "opacity-100 translate-y-0",
            !isOpen && "opacity-0 -translate-y-1 pointer-events-none"
          )}
        >
          {filteredOptions?.length === 0 ? (
            <div className="py-2 p-4">Not found</div>
          ) : (
            <ul className="py-1">
              {filteredOptions?.map((opt, i) => (
                <li
                  key={i}
                  onClick={() => {
                    toggleOption(opt.value);
                  }}
                  className="cursor-pointer px-2 py-1 truncate"
                >
                  {opt.label}
                </li>
              ))}
            </ul>
          )}
          {/* <ul className="py-1">
            {filteredOptions?.map((opt, i) => (
              <li
                key={i}
                onClick={() => {
                  toggleOption(opt.value);
                }}
                className="cursor-pointer px-2 py-1"
              >
                {opt.label}
              </li>
            ))}
          </ul> */}
        </div>
      </div>
    </>
  );
}
