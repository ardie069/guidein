import NextTopLoader from "nextjs-toploader";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NextTopLoader color="#000000" height={2} showSpinner={false} />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
