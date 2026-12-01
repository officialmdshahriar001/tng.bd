import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/Shell";
export const metadata: Metadata={title:"TNG GROUP BD — Building Businesses. Connecting Technology.",description:"TNG GROUP BD — the businesses, the technology connecting them, and the governance system keeping them accountable.",metadataBase:new URL("https://tng.bd")};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}