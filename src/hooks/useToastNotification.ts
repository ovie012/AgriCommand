import { useNotificationStore } from "@/store/notificationStore";
import { toast } from "@/hooks/use-toast";

/**
 * Hook that provides a notify function which:
 * 1. Shows a toast notification
 * 2. Adds the notification to the notification store
 */
export function useToastNotification() {
  const { addNotification } = useNotificationStore();

  const notify = (
    title: string,
    message: string,
    type: "info" | "success" | "warning" | "error" = "success"
  ) => {
    // Show toast
    toast({
      title,
      description: message,
      variant: type === "error" ? "destructive" : "default",
    });

    // Add to notification store
    addNotification({
      id: `n${Date.now()}`,
      title,
      message,
      type,
      read: false,
      timestamp: new Date().toISOString(),
    });
  };

  return { notify };
}
