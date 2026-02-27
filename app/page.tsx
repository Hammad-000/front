"use client";
import Image from "next/image";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
 const router = useRouter();

 
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard"); 
    } else {
      router.push("/login"); 
    }
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen">
      <p>Loading...</p>
    </div>
  );
}
