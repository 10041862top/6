import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "政府採購整合儀表板",
  description: "整合即時標案爬蟲、歷年標案查詢與公司關係圖的單一網頁應用程式",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body>
        {children}
      </body>
    </html>
  );
}
