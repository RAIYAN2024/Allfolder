import React, { useState } from "react";
import { InputNumber, Select, Space } from "antd";

const { Option } = Select;

const NumericInputWithUnit: React.FC = () => {
  const [unit, setUnit] = useState<"kg" | "g">("kg");

  // Allowed keys for both decimal and integer inputs
  const allowedKeys = [
    "Backspace",
    "ArrowLeft",
    "ArrowRight",
    "Delete",
    "Tab",
    "Enter",
    "-", // Usually disallow negative, but if needed you can customize
    ".",
  ];

  // Key press handler based on unit
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (unit === "kg") {
      // Decimal input with up to 3 decimals: allow digits, dot, navigation keys
      const isNumberKey = /^[0-9]$/.test(e.key);
      if (!isNumberKey && !allowedKeys.includes(e.key)) {
        e.preventDefault();
      }
    } else {
      // g unit - integer only - allow digits and navigation keys only
      const isDigit = /^[0-9]$/.test(e.key);
      if (!isDigit && !allowedKeys.filter((k) => k !== ".").includes(e.key)) {
        e.preventDefault();
      }
    }
  };

  // Paste handler to prevent invalid pastes
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasteData = e.clipboardData.getData("text");

    if (unit === "kg") {
      // Accept decimal with up to 3 decimals (regex allows decimals)
      if (!/^\d*\.?\d{0,3}$/.test(pasteData)) {
        e.preventDefault();
      }
    } else {
      // Accept only digits (integer)
      if (!/^\d+$/.test(pasteData)) {
        e.preventDefault();
      }
    }
  };

  // min/max and precision depend on unit
  const min = unit === "kg" ? 0.001 : 1;
  const max = unit === "kg" ? 300 : 300000;
  const precision = unit === "kg" ? 3 : 0;

  return (
    <Space>
      <InputNumber
        style={{ width: 500 }}
        min={min}
        max={max}
        precision={precision}
        step={unit === "kg" ? 0.001 : 1}
        onKeyPress={handleKeyPress}
        onPaste={handlePaste}
        placeholder={`${unit === "kg" ? "0.001~300" : "1~3000000"}`}
        addonAfter={
          <Select
            value={unit}
            onChange={(value) => setUnit(value)}
            style={{ width: 80 }}
          >
            <Option value="kg">kg</Option>
            <Option value="g">g</Option>
          </Select>
        }
      />
    </Space>
  );
};

export default NumericInputWithUnit;
