"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

function YourComponent() {
  const router = useRouter();
  useEffect(() => {
    router.push("/classes/offline");
  }, [router]);
}

export default YourComponent;
