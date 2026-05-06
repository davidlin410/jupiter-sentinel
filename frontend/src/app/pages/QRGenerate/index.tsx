import { useEffect, useState } from "react";
import axios from "axios";
// import { QRCodeSVG } from "qrcode.react";

// Local Imports
import Logo from "@/assets/appLogo.svg?react";
import { Button, Card } from "@/components/ui";
import { Page } from "@/components/shared/Page";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { User } from "@/@types/user";
import QRCode from 'react-qr-code';

const API_URL = import.meta.env.VITE_API_BASE_URL;
type QRGenerateResponse = {
  secret: string;
  //qrDataUrl: string;
  otpauth: string;
  user: User;
}

export default function QRGenerate() {
  const [qrUrl, setQrUrl] = useState<string>("");
  const [secret, setSecret] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    const previousClassList = document.documentElement.classList.value;

    document.documentElement.classList.add("dark");

    return () => {
      document.documentElement.className = previousClassList;
    };
  }, []);

  useEffect(() => {
    const generateQR = async () => {
      try {
        const storedUser = localStorage.getItem("pending2FAUser");
        const userData: User | null = storedUser ? JSON.parse(storedUser) : null;

        if (userData?.enable_google2fa && userData?.google2fa_secret) {
          const queryParams = new URLSearchParams(window.location.search);
          const redirect = queryParams.get("redirect");

          const verificationURL = redirect
            ? `/verification?redirect=${encodeURIComponent(redirect)}`
            : "/verification";

          navigate(verificationURL);
          return;
        }

        if (!userData?.id) {
          throw new Error("User data is missing");
        }

        const token = localStorage.getItem("pendingUserToken");
        const response: any = await axios.get<QRGenerateResponse>(
            `${API_URL}/2fa/generate`,
            {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            withCredentials: true, // if backend uses cookies
            },
        );

        setQrUrl(response.data.otpauth);
        setSecret(response.data.secret);

        localStorage.setItem("pending2FAUser", JSON.stringify(response.data.user));
        localStorage.setItem("pending2FASecret", response.data.secret);
      } catch (err) {
        console.error(err);
        setError(t("nav.auth.qr_generate.failed_qr_generate"));
      }
    };

    generateQR();
  }, [navigate, t]);

  const handleQRScan = () => {
    const queryParams = new URLSearchParams(window.location.search);
    const redirect = queryParams.get("redirect");

    const verificationURL = redirect
      ? `/verification?redirect=${encodeURIComponent(redirect)}`
      : "/verification";

    navigate(verificationURL);
  };

  return (
    <Page title="Login">
      <main className="min-h-100vh grid w-full grow grid-cols-1 place-items-center">
        <div className="w-full max-w-[26rem] p-4 sm:px-5">
          <div className="text-center">
            <Logo className="mx-auto size-16" />
            <div className="mt-4">
              <h2 className="dark:text-dark-100 text-2xl font-semibold text-gray-600">
                {t("nav.auth.qr_generate.setup_google_2fa")}
              </h2>
              <p className="dark:text-dark-300 text-gray-400">
                {t("nav.auth.qr_generate.scan_qr_code_description")}
              </p>
            </div>
          </div>

          <Card className="mt-5 rounded-lg p-5 lg:p-7">
            {error ? (
              <div className="text-center text-red-500">{error}</div>
            ) : qrUrl ? (
              <div className="flex flex-col items-center">                
                <div className="p-4 bg-white rounded-xl shadow">
                  <QRCode 
                      value={qrUrl} 
                      size={256} 
                      bgColor="#ffffff"
                      fgColor="#000000"
                  />
                </div>
                <p className="mt-4 break-all text-sm text-gray-500">
                  {t("nav.auth.qr_generate.backup_code")}:{" "}
                  <strong>{secret}</strong>
                </p>
              </div>
            ) : (
              <div className="text-center text-gray-400">
                {t("nav.auth.qr_generate.loading_qr_code")}
              </div>
            )}

            <Button
              className="mt-5 w-full"
              color="primary"
              onClick={handleQRScan}
            >
              {t("nav.auth.qr_generate.qr_scan")}
            </Button>
          </Card>

          <div className="dark:text-dark-300 mt-8 flex justify-center text-xs text-gray-400">
            <a href="#">{t("nav.auth.qr_generate.privacy_notice")}</a>
            <div className="dark:bg-dark-500 mx-2.5 my-0.5 w-px bg-gray-200"></div>
            <a href="#">{t("nav.auth.qr_generate.terms_of_service")}</a>
          </div>
        </div>
      </main>
    </Page>
  );
}