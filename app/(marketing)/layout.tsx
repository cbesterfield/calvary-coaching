import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import ConvexClientProvider from "@/components/providers/ConvexClientProvider";
import { ReactNode } from "react";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <ConvexClientProvider>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </ConvexClientProvider>
  );
}
