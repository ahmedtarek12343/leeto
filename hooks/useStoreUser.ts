"use client";
import { useUser } from "@clerk/clerk-react";
import { useConvexAuth } from "convex/react";
import { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { Id } from "../convex/_generated/dataModel";

export function useStoreUser() {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const { user } = useUser();
  const [userId, setUserId] = useState<Id<"users"> | null>(null);
  const syncUser = useMutation(api.users.syncUser);
  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }
    async function createUser() {
      try {
        const id = await syncUser();
        setUserId(id);
      } catch (error) {
        console.error("Failed to store user:", error);
      }
    }
    createUser();
    return () => {
      setUserId(null);
    };
  }, [isAuthenticated, syncUser, user?.id]);
  return {
    isLoading: isLoading || (isAuthenticated && userId === null),
    isAuthenticated: isAuthenticated && userId !== null,
  };
}
