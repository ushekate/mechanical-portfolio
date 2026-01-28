import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata = {
  title: "Mechanical Engineer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <body className="min-h-screen"> */}
      <body className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-100 dark:bg-black">
        <ThemeProvider>
          <Navbar />
          <CustomCursor />
          <main className="max-w-6xl mx-auto pt-20 px-4 py-8">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

