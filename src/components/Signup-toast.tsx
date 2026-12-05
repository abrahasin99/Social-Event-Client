
"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export function SignupToast() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const signup = searchParams.get("signup");
    const signin = searchParams.get("signin");

    if (signup === "success") {
      toast.success("Account created successfully!");
      router.replace("/");
    }

    if (signin === "success") {
      toast.success("Signed in successfully!");
      router.replace("/");
    }
  }, [searchParams, router]);

  return null;
}
