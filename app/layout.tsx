import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar, Header } from "@/components/layout";
import { FilterProvider } from "@/contexts/FilterContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Percimon Dashboard",
  description: "Dashboard de análisis para Percimon - Heladerías de Yogurt Saludable",
  icons: {
    icon: "https://www.percimon.com/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased bg-[#F8FFFE]`}>
        <FilterProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <Header />
              <main className="flex-1 p-6 lg:p-8 overflow-auto">
                {children}
              </main>
            </div>
          </div>
        </FilterProvider>
      </body>
    </html>
  );
}
