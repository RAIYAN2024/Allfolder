"use client";
import { cn } from "@/lib/utils";
import React, { useState, useRef } from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
  arrow as floatingArrow,
  Placement,
  size,
} from "@floating-ui/react";
import { createPortal } from "react-dom";

type Position = Placement;

interface PopoverProps {
  children: React.ReactElement;
  content: React.ReactNode;
  position?: Position;
  showArrow?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  width?: number | string;
  maxWidth?: number | string;
  maxHeight?: number | string;
  trigger?: "hover" | "click" | "both";
  arrowClassName?: string;
  popoverClassName?: string;
  offset?: number;
  className?: string;
  portal?: boolean;
}

const ARROW_SIZE = 8;
const DEFAULT_POPOVER_WIDTH = 222;
const DEFAULT_OFFSET = 6;

export function SidebarPopover({
  children,
  content,
  position = "top",
  showArrow = true,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  width = DEFAULT_POPOVER_WIDTH,
  maxWidth,
  maxHeight,
  trigger = "both",
  arrowClassName = "",
  popoverClassName = "",
  offset: offsetValue = DEFAULT_OFFSET,
  className,
  portal = true,
}: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const arrowRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  const { x, y, strategy, placement, middlewareData, refs } = useFloating({
    placement: position,
    middleware: [
      offset(showArrow ? offsetValue + ARROW_SIZE : offsetValue),
      flip(),
      shift({ padding: 16 }),
      floatingArrow({ element: arrowRef }),
      size({
        apply({ elements }) {
          Object.assign(elements.floating.style, {
            maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
            maxHeight:
              typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
            width: typeof width === "number" ? `${width}px` : width,
          });
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
    open: isOpen,
    onOpenChange: (open) => {
      if (!isControlled) {
        setUncontrolledOpen(open);
      }
      onOpenChange?.(open);
    },
  });

  const setOpen = (open: boolean) => {
    if (!isControlled) {
      setUncontrolledOpen(open);
    }
    onOpenChange?.(open);
  };

  const handleMouseEnter = () => {
    if (trigger === "hover" || trigger === "both") {
      isHovering.current = true;
      setOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === "hover" || trigger === "both") {
      isHovering.current = false;
      setTimeout(() => {
        if (!isHovering.current) {
          setOpen(false);
        }
      }, 5);
    }
  };

  const handleClick = () => {
    if (trigger === "click" || trigger === "both") {
      setOpen(!isOpen);
    }
  };

  const triggerProps: React.HTMLAttributes<HTMLElement> & {
    ref: React.Ref<HTMLElement>;
    "aria-haspopup": "true";
    "aria-expanded": boolean;
  } = {
    ref: refs.setReference,
    "aria-haspopup": "true" as const,
    "aria-expanded": isOpen,
  };

  if (trigger === "hover" || trigger === "both") {
    triggerProps.onMouseEnter = handleMouseEnter;
    triggerProps.onMouseLeave = handleMouseLeave;
  }

  if (trigger === "click" || trigger === "both") {
    triggerProps.onClick = handleClick;
  }

  const triggerElement = React.cloneElement(children, triggerProps);

  const staticSide = {
    top: "bottom",
    bottom: "top",
    left: "right",
    right: "left",
  }[placement.split("-")[0]] as string;

  const arrowStyle: React.CSSProperties = {
    left:
      middlewareData.arrow?.x != null ? `${middlewareData.arrow.x}px` : "50%",
    top:
      middlewareData.arrow?.y != null ? `${middlewareData.arrow.y}px` : "50%",
    [staticSide]: `-${ARROW_SIZE / 2}px`,
  };

  const popoverStyle: React.CSSProperties = {
    position: strategy,
    top: y ?? 0,
    left: x ?? 0,
    zIndex: 50,
    width: typeof width === "number" ? `${width}px` : width,
    maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
    maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
  };

  const popoverContent = (
    <div
      ref={refs.setFloating}
      style={popoverStyle}
      onMouseEnter={
        trigger === "hover" || trigger === "both" ? handleMouseEnter : undefined
      }
      onMouseLeave={
        trigger === "hover" || trigger === "both" ? handleMouseLeave : undefined
      }
      role="listbox"
      tabIndex={-1}
      className={cn(
        "bg-white rounded-none shadow-[0 0 10px #ddd] border border-gray-200 p-4 cursor-pointer",
        popoverClassName,
        className
      )}
    >
      <div className="text-sm text-gray-800">{content}</div>
      {showArrow && (
        <div
          ref={arrowRef}
          style={arrowStyle}
          className={cn(
            "absolute w-4 h-4 bg-white rotate-45 border-t border-l border-gray-200",
            arrowClassName
          )}
        />
      )}
    </div>
  );

  return (
    <>
      {triggerElement}
      {isOpen &&
        (portal ? createPortal(popoverContent, document.body) : popoverContent)}
    </>
  );
}
