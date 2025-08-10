
import "./globals.css";
import NavBar from "@/components/navBar";
import {
    ClerkProvider,

} from '@clerk/nextjs'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <ClerkProvider>
    <html lang="en">
      <body>
        <NavBar />
        <div className="max-w-4xl mx-auto p-4 ">
            {children}
        </div>

      </body>
    </html>
      </ClerkProvider>
  );
}
