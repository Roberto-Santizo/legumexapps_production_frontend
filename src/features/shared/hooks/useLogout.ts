import { useDispatch } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { logout } from "@/features/auth/auth";
import type { AppDispatch } from "@/config/config";
import { clearAssistantCache } from "@/features/weekly-plan-task-assistant/infrastructure/utils/assistantConversations";

export function useLogout() {
    const dispatch = useDispatch<AppDispatch>();
    const queryClient = useQueryClient();

    return () => {
        clearAssistantCache(queryClient);
        dispatch(logout());
    };
}
