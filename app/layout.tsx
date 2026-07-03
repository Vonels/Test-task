import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { Toaster } from "sonner";
import ThemeProvider from "@/components/providers/ThemeProvider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", geist.variable)}
    >
      <body className="antialiased">
        <ThemeProvider>
          <AuthProvider>
            <Navbar />

            <main>{children}</main>

            <Footer />

            <Toaster
              richColors
              position="top-right"
              theme="dark"
              duration={3000}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
