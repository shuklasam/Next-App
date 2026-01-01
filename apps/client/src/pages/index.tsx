import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import { Button } from "@repo/ui/button";
import { Signup } from "@repo/ui/Components/Signup";
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export default function Home() {
  return (
    <>
    {/* <Button appName="Next">Button</Button> */}
    <Signup onClick={(email, password) => {
        alert(email);
        alert(password);
    }}/>
    </>
  );
}
