// hooks/useOtpResend.ts
import { useCallback, useEffect, useState } from "react";

export const useOtpResend = (initialTime = 60) => {
  const [timer, setTimer] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);

  // Start countdown
  const start = useCallback(() => {
    setTimer(initialTime);
    setIsRunning(true);
  }, [initialTime]);

  // Trigger resend + start
  const resendOtp = useCallback(() => {
    console.log("OTP resent"); // Replace with actual API call
    start();
  }, [start]);

  // ✅ Reset the timer manually
  const otpReset = useCallback(() => {
    setTimer(initialTime);
    setIsRunning(false);
  }, [initialTime]);

  // Countdown logic
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return {
    timer,
    isRunning,
    resendOtp,
    start,
    otpReset, // renamed here
  };
};
