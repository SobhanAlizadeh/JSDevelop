// src/app/global-not-found.tsx
// صفحه ۴۰۴ سراسری — چون layout اصلی داخل سگمنت [lang] است (الگوی i18n)،
// مسیرهای بدون تطابق از این فایل رندر می‌شوند و باید خودشان <html> کامل داشته باشند.
// طبق مستندات Next 16: experimental.globalNotFound = true در next.config لازم است.
import "./globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="fa" dir="rtl">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#030712",
          color: "#f8fafc",
          fontFamily: "Vazirmatn, Tahoma, sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            padding: "24px",
          }}
        >
          <div
            style={{
              fontSize: "96px",
              fontWeight: 900,
              lineHeight: 1,
              background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            404
          </div>
          <p style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
            صفحه مورد نظر پیدا نشد
          </p>
          <p style={{ fontSize: "14px", color: "#94a3b8", margin: 0 }}>
            The page you are looking for does not exist.
          </p>
          {/* global-not-found خارج از روتر است — Link اینجا معنا ندارد */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            style={{
              marginTop: "12px",
              padding: "12px 24px",
              borderRadius: "12px",
              background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
              color: "#ffffff",
              fontWeight: 700,
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            بازگشت به صفحه اصلی
          </a>
        </div>
      </body>
    </html>
  );
}
