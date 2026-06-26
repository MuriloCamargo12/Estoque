import { Geist, Geist_Mono } from "next/font/google";
import { AosInit } from "@/app/(application)/components/aos-init";
import SideBar from "@/app/(application)/components/SideBar";
import { Toaster } from "react-hot-toast";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased w-full`}
    >
      <div className="min-h-full flex flex-col md:flex-row">
        <AosInit/>
        <SideBar/>
        {children}
        <Toaster position="top-right" toastOptions={{duration: 2000}}/>
      </div>
    </div>
  );
}
