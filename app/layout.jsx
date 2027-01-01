import "./globals.css";

export const metadata = {
  title: "SHEIKH BRAND — Premium Clothing | Wear Your Style",
  description:
    "SHEIKH BRAND is a premium clothing & lifestyle label. Shop the RLX Quartz Watch launch offer — Rs. 2,499 with Cash on Delivery across Pakistan.",
  keywords: ["Sheikh Brand", "premium clothing", "watch", "Pakistan", "COD", "Wear Your Style"]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
