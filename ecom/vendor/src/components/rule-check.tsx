import { CircleCheck, CircleX } from "lucide-react";

// ✅ Helper Component
function RuleCheck({ valid, label }: { valid: boolean; label: string }) {
  return (
    <div className="flex items-center gap-0.5">
      <span
        className={`w-4 h-4 rounded-full  flex items-center justify-center ${
          valid
            ? "border-green-500 text-green-500"
            : "border-red-500 text-red-500"
        }`}
      >
        {valid ? <CircleCheck /> : <CircleX />}
      </span>
      <span className={valid ? "text-green-600" : "text-red-500"}>{label}</span>
    </div>
  );
}

function PasswordRules({
  hasNumber,
  hasLetter,
  hasMinLength,
  hasSymbol,
  errors,
}: {
  hasNumber: boolean;
  hasLetter: boolean;
  hasMinLength: boolean;
  errors: { message: string } | null;
  hasSymbol: boolean;
}) {
  return (
    <div className="flex flex-col gap-0 mt-2">
      <div className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
        <RuleCheck valid={hasNumber} label="অন্তত একটি সংখ্যা" />
        <RuleCheck valid={hasLetter} label="অন্তত একটি অক্ষর" />
        <RuleCheck valid={hasMinLength} label="অন্তত ৮টি অক্ষর" />
        <RuleCheck valid={hasSymbol} label="অন্তত একটি প্রতীক" />
      </div>
      {errors && <p className="text-sm text-red-600">{errors.message}</p>}
    </div>
  );
}

export { PasswordRules };
