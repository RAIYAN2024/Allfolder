"use client";

import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils"; // or use clsx

type CollapsibleContextType = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

const CollapsibleContext = createContext<CollapsibleContextType | null>(null);

function useCollapsibleContext() {
  const context = useContext(CollapsibleContext);
  if (!context) throw new Error("Collapsible must be used within context");
  return context;
}

export function Collapsible({
  children,
  defaultOpen = false,
}: {
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <CollapsibleContext.Provider value={{ open, setOpen }}>
      <div className="w-full">{children}</div>
    </CollapsibleContext.Provider>
  );
}

export function CollapsibleTrigger({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useCollapsibleContext();

  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={cn(
        "w-full text-left font-medium px-4 py-2 rounded hover:bg-gray-100 transition-all",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function CollapsibleContent({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number; // in ms
}) {
  const { open } = useCollapsibleContext();
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [render, setRender] = useState(open);

  useEffect(() => {
    if (open) {
      setRender(true);
      requestAnimationFrame(() => {
        if (innerRef.current) {
          setHeight(innerRef.current.scrollHeight);
        }
      });
    } else {
      if (innerRef.current) {
        setHeight(innerRef.current.scrollHeight);
        // allow animation to complete before hiding
        setTimeout(() => setRender(false), 300 + delay);
        requestAnimationFrame(() => setHeight(0));
      }
    }
  }, [open, delay]);

  return (
    <div
      style={{
        height: open ? height : 0,
        transition: `height 300ms ease ${delay}ms, opacity 300ms ease ${delay}ms`,
        opacity: open ? 1 : 0,
        overflow: "hidden",
      }}
      className={cn("transition-all", className)}
    >
      {render && (
        <div ref={innerRef} className="py-2">
          {children}
        </div>
      )}
    </div>
  );
}
