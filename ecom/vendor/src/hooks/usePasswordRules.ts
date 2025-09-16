// hooks/usePasswordRules.ts
import { useMemo } from "react";

export function usePasswordRules(password: string) {
  return useMemo(() => {
    const hasNumber = /\d/.test(password);
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasMinLength = password.length >= 8;
    const hasSymbol = /[@#$%&*]/.test(password);

    return {
      hasNumber,
      hasLetter,
      hasMinLength,
      hasSymbol,
      isValid: hasNumber && hasLetter && hasMinLength && hasSymbol,
    };
  }, [password]);
}
