import { useEffect } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded shadow-lg text-white font-medium transition-all
        ${type === "success" ? "bg-green-600" : "bg-red-600"}`}
      role="alert"
    >
      {message}
      <button className="ml-4 text-white/80 hover:text-white" onClick={onClose}>
        &times;
      </button>
    </div>
  );
}
