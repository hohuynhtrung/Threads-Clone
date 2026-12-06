import { Outlet } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { useTranslation } from "react-i18next";
import ThreadsRing from "@/components/common/ThreadsRing";
import AuthFooter from "./AuthFooter";

function AuthLayout() {
  const { t } = useTranslation();

  return (
    <div className="bg-background relative flex min-h-screen flex-col overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <ThreadsRing className="absolute -top-28 -left-40 hidden w-115 rotate-[-20deg] md:block" />
        <ThreadsRing className="absolute -top-44 left-1/2 w-95 -translate-x-1/2 rotate-6" />
        <ThreadsRing className="absolute -top-16 -right-32 hidden w-140 rotate-18 md:block" />
      </div>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-24">
        <div className="w-full max-w-92.5">
          <Outlet />
        </div>
      </main>

      <AuthFooter />

      <div className="absolute right-6 bottom-6 z-10 hidden flex-col items-center gap-2 lg:flex">
        <span className="text-muted-foreground text-xs">
          {t("auth.scanApp")}
        </span>
        <div className="rounded-2xl border bg-white p-3">
          <QRCodeSVG
            value="https://www.threads.com"
            size={96}
            fgColor="#000000"
            bgColor="#ffffff"
          />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
