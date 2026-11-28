"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getSession, logout } from "@/lib/api/auth";
import { toApiError } from "@/lib/api/errors";

const SESSION_KEY = ["session"];

export function useSession() {
  return useQuery({
    queryKey: SESSION_KEY,
    queryFn: getSession,
    retry: 1,
    staleTime: 5 * 60_000,
  });
}

export function useLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      qc.setQueryData(SESSION_KEY, { authenticated: false });
      toast.success("Signed out");
    },
    onError: (e) => toast.error(toApiError(e).userMessage),
  });
}
