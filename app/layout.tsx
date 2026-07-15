import "./globals.css";

import { ReactNode } from "react";
import { ModalProvider } from "@/components/modal/context";
import  ModalRoot from  "@/components/modal/ModalRoot";
import { Toaster } from "sonner";
import Cursor from "@/components/Cursor";
export const metadata = {
  title: "MERCER FAMILY",
  description: "Official Family Portal",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <Cursor />

  <ModalProvider>

    {children}

    <ModalRoot />

    <Toaster
      position="top-center"
      richColors
      theme="dark"
      closeButton
    />

  </ModalProvider>

</body>
    </html>
  );
}