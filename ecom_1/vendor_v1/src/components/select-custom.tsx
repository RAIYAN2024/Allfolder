import React, { useState, useRef, useEffect } from "react";

export interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

type SelectMode = "single" | "multiple";

// Separate onChange types for single and multiple modes
type OnChangeSingle = (value: string) => void;
type OnChangeMultiple = (value: string[]) => void;

// Union type for props based on mode
type SelectPropsBase = {
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  allowClear?: boolean;
  searchable?: boolean;
  className?: string;
  maxDisplayedItems?: number;
};

type SelectPropsSingle = SelectPropsBase & {
  mode?: "single";
  value?: string;
  onChange: OnChangeSingle;
};

type SelectPropsMultiple = SelectPropsBase & {
  mode: "multiple";
  value?: string[];
  onChange: OnChangeMultiple;
  maxDisplayedItems?: number;
};

type SelectProps = SelectPropsSingle | SelectPropsMultiple;

const Select: React.FC<SelectProps> = (props) => {
  const {
    options,
    value,
    onChange,
    mode = "single",
    placeholder = "Select an option...",
    disabled = false,
    allowClear = true,
    searchable = true,
    className = "",
    maxDisplayedItems = 3,
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Safe value handling with defaults
  const safeValue = value ?? (mode === "multiple" ? [] : "");

  // Filter options based on search term
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (optionValue: string) => {
    if (mode === "single") {
      (onChange as OnChangeSingle)(optionValue);
      setIsOpen(false);
      setSearchTerm("");
    } else {
      const currentValue = safeValue as string[];
      if (currentValue.includes(optionValue)) {
        (onChange as OnChangeMultiple)(
          currentValue.filter((v) => v !== optionValue)
        );
      } else {
        (onChange as OnChangeMultiple)([...currentValue, optionValue]);
      }
    }
  };

  const handleClear = () => {
    if (mode === "single") {
      (onChange as OnChangeSingle)("");
    } else {
      (onChange as OnChangeMultiple)([]);
    }
    setSearchTerm("");
  };

  const handleClearSingle = (optionValue: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (mode === "multiple") {
      (onChange as OnChangeMultiple)(
        (safeValue as string[]).filter((v) => v !== optionValue)
      );
    }
  };

  const getSelectedLabels = () => {
    if (mode === "single") {
      const selectedOption = options.find((opt) => opt.value === safeValue);
      return selectedOption ? [selectedOption.label] : [];
    } else {
      const multipleValue = Array.isArray(safeValue) ? safeValue : [];
      return multipleValue.map(
        (val) => options.find((opt) => opt.value === val)?.label || val
      );
    }
  };

  const isOptionSelected = (optionValue: string) => {
    if (mode === "single") {
      return safeValue === optionValue;
    } else {
      const multipleValue = Array.isArray(safeValue) ? safeValue : [];
      return multipleValue.includes(optionValue);
    }
  };

  // Generate unique keys for options to handle duplicates
  const getOptionKey = (option: Option, index: number) => {
    return `${option.value}-${index}`;
  };

  const displayedItems = getSelectedLabels();
  const shouldShowRemainingCount =
    mode === "multiple" && displayedItems.length > maxDisplayedItems;
  const itemsToDisplay = shouldShowRemainingCount
    ? displayedItems.slice(0, maxDisplayedItems)
    : displayedItems;
  const remainingCount = displayedItems.length - maxDisplayedItems;

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Input and selected items display */}
      <div
        className={`
          min-h-12 w-full rounded-lg border border-gray-300 bg-white p-2
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          ${
            disabled
              ? "bg-gray-100 cursor-not-allowed opacity-50"
              : "cursor-pointer"
          }
          flex flex-wrap items-center gap-2
        `}
        onClick={() => !disabled && setIsOpen(true)}
      >
        {/* Selected items */}
        {mode === "multiple" ? (
          <>
            {itemsToDisplay.map((label, index) => {
              const multipleValue = Array.isArray(safeValue) ? safeValue : [];
              const optionValue = multipleValue[index];
              return (
                <span
                  key={`selected-${optionValue}-${index}`}
                  className="inline-flex items-center bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full"
                >
                  {label}
                  {!disabled && (
                    <button
                      type="button"
                      onClick={(e) => handleClearSingle(optionValue, e)}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  )}
                </span>
              );
            })}

            {/* Remaining count */}
            {shouldShowRemainingCount && (
              <span className="text-sm text-gray-500">
                +{remainingCount} more
              </span>
            )}
          </>
        ) : (
          // Single mode display
          displayedItems.length > 0 && (
            <span className="text-gray-900">{displayedItems[0]}</span>
          )
        )}

        {/* Placeholder when no items selected */}
        {displayedItems.length === 0 && !searchTerm && (
          <span className="text-gray-500">{placeholder}</span>
        )}

        {/* Search input when dropdown is open */}
        {isOpen && searchable && (
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 min-w-20 outline-none bg-transparent"
            placeholder="Search..."
            autoFocus
          />
        )}

        {/* Clear and dropdown icons */}
        <div className="ml-auto flex items-center space-x-1">
          {allowClear && displayedItems.length > 0 && !disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          )}
          <span className="text-gray-400 transform transition-transform">
            {isOpen ? "▲" : "▼"}
          </span>
        </div>
      </div>

      {/* Dropdown menu */}
      {isOpen && !disabled && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
          {filteredOptions.length === 0 ? (
            <div className="p-3 text-gray-500 text-center">
              {searchTerm ? "No options found" : "No options available"}
            </div>
          ) : (
            <ul className="py-1">
              {filteredOptions.map((option, index) => (
                <li
                  key={getOptionKey(option, index)}
                  className={`
                    px-3 py-2 cursor-pointer transition-colors
                    ${
                      isOptionSelected(option.value)
                        ? "bg-blue-100 text-blue-800"
                        : "hover:bg-gray-100"
                    }
                    ${option.disabled ? "opacity-50 cursor-not-allowed" : ""}
                  `}
                  onClick={() => !option.disabled && handleSelect(option.value)}
                >
                  <div className="flex items-center">
                    {mode === "multiple" && (
                      <input
                        type="checkbox"
                        checked={isOptionSelected(option.value)}
                        readOnly
                        className="mr-2"
                        disabled={option.disabled}
                      />
                    )}
                    {option.label}
                    {mode === "single" && isOptionSelected(option.value) && (
                      <span className="ml-auto text-blue-600">✓</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default Select;
