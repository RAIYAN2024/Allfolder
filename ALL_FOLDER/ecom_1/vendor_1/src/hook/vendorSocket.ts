// hooks/useRealtimeVendorStatus.ts
"use client";

import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";

interface VendorStatusUpdate {
  vendorId: string;
  status: "online" | "offline";
  last_seen?: string; // string from backend, not Date
}

let socket: Socket | null = null;

export function useRealtimeVendorStatus(vendorId: string) {
  const [status, setStatus] = useState<"online" | "offline">("offline");
  const [lastSeen, setLastSeen] = useState<Date | null>(null);
  const hasConnected = useRef(false); // prevent multiple sockets

  useEffect(() => {
    if (!vendorId || hasConnected.current) return;

    socket = io("http://localhost:4100", {
      query: { vendorId },
      transports: ["websocket"], // optional: force WebSocket
    });

    hasConnected.current = true;

    const handleStatusUpdate = (data: VendorStatusUpdate) => {
      if (data.vendorId === vendorId) {
        setStatus(data.status);
        if (data.last_seen) {
          setLastSeen(new Date(data.last_seen)); // ✅ convert to Date
        }
      }
    };

    socket.on("vendor-status-change", handleStatusUpdate);

    return () => {
      socket?.off("vendor-status-change", handleStatusUpdate);
      socket?.disconnect();
      socket = null;
      hasConnected.current = false;
    };
  }, [vendorId]);

  return { status, lastSeen };
}
