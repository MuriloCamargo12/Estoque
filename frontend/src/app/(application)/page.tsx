"use client"
import Dashboard from "@/app/(application)/components/Dashboard";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    async function verificarAuth() {
      const token = localStorage.getItem("token");
      if (!token) {
        router.replace("/login");
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/data`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      })
      
      if(!response.ok) {
        localStorage.removeItem("token");
        router.replace("/login");
        return;
      }
    }
    verificarAuth()
  }, [router]);

  return (
    <div className="w-full flex md:flex-row flex-col bg-gray-200">
      <Dashboard />
    </div>
  );
}
