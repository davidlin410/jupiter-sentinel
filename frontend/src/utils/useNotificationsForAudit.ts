import { useEffect } from "react";
import { io, Socket } from "socket.io-client";
import { Transaction } from "@/app/pages/transactions/data";
import { Category } from "@/app/pages/stores/data";

let socket: Socket | null = null;

function getSocket(): Socket | null {
  if (!socket) {
    const token = localStorage.getItem("authToken");
    if (!token) {
      console.warn("[SOCKET] No token found, socket not connecting");
      return null;
    }

    socket = io(import.meta.env.VITE_API_BASE_URL + "/notifications", {
      transports: ["websocket"],
      auth: { token },
    });

    socket.on("connect", () => console.log("[SOCKET] Connected:", socket?.id));
    socket.on("disconnect", (reason) =>
      console.log("[SOCKET] Disconnected:", reason)
    );
    socket.on("connect_error", (err: Error) =>
      console.error("[SOCKET] Connection error:", err.message)
    );
  }
  return socket;
}

// ---- Transaction Notifications ----
export function useNotificationsForAudit(
  onAudited: (payload: Pick<Transaction, "id" | "is_audited">) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Pick<Transaction, "id" | "is_audited">) => {
      console.log("[SOCKET] transactionAudited:", payload);
      onAudited(payload);
    };

    s.on("transactionAudited", handler);

    return () => {
      s.off("transactionAudited", handler);
    };
  }, [onAudited]);
}

export function useNotificationsForApproved(
  onApproved: (payload: Pick<Transaction, "id" | "is_approved_by_super_admin">) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Pick<Transaction, "id" | "is_approved_by_super_admin">) => {
      console.log("[SOCKET] transactionApproved:", payload);
      onApproved(payload);
    };

    s.on("transactionApproved", handler);

    return () => {
      s.off("transactionApproved", handler);
    };
  }, [onApproved]);
}

export function useNotificationsForCreated(
  onCreated: (payload: Transaction) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Transaction) => {
      console.log("[SOCKET] transactionCreated:", payload);
      onCreated(payload);
    };

    s.on("transactionCreated", handler);

    return () => {
      s.off("transactionCreated", handler);
    };
  }, [onCreated]);
}

export function useNotificationsForUpdated(
  onUpdated: (payload: Transaction) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Transaction) => {
      console.log("[SOCKET] transactionUpdated:", payload);
      onUpdated(payload);
    };

    s.on("transactionUpdated", handler);

    return () => {
      s.off("transactionUpdated", handler);
    };
  }, [onUpdated]);
}

export function useNotificationsForDeleted(
  onDeleted: (payload: Transaction) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Transaction) => {
      console.log("[SOCKET] transactionDeleted:", payload);
      onDeleted(payload);
    };

    s.on("transactionDeleted", handler);

    return () => {
      s.off("transactionDeleted", handler);
    };
  }, [onDeleted]);
}

// ---- Category Notifications ----
export function useNotificationsForCategoryStatusChanged(
  onStatusChanged: (payload: Pick<Category, "id">) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Pick<Category, "id">) => {
      console.log("[SOCKET] categoryStatusChanged:", payload);
      onStatusChanged(payload);
    };

    s.on("categoryStatusChanged", handler);

    return () => {
      s.off("categoryStatusChanged", handler);
    };
  }, [onStatusChanged]);
}

export function useNotificationsForCategoryCreated(
  onCreated: (payload: Pick<Category, "id">) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Pick<Category, "id">) => {
      console.log("[SOCKET] categoryCreated:", payload);
      onCreated(payload);
    };

    s.on("categoryCreated", handler);

    return () => {
      s.off("categoryCreated", handler);
    };
  }, [onCreated]);
}

export function useNotificationsForCategoryDeleted(
  onDeleted: (payload: Pick<Category, "id">) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Pick<Category, "id">) => {
      console.log("[SOCKET] categoryDeleted:", payload);
      onDeleted(payload);
    };

    s.on("categoryDeleted", handler);

    return () => {
      s.off("categoryDeleted", handler);
    };
  }, [onDeleted]);
}

export function useNotificationsForAuthorized(
  onAuthorized: (payload: Transaction) => void
) {
  useEffect(() => {
    const s = getSocket();
    if (!s) return;

    const handler = (payload: Transaction) => {
      console.log("[SOCKET] transactionAuthorized:", payload);
      onAuthorized(payload);
    };

    s.on("transactionAuthorized", handler);

    return () => {
      s.off("transactionAuthorized", handler);
    };
  }, [onAuthorized]);
}