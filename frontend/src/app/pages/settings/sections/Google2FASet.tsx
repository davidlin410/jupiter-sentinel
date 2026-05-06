// Import Dependencies
import { PhoneIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { EnvelopeIcon, UserIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { HiPencil } from "react-icons/hi";

// Local Imports
import { Button } from "@/components/ui";
import { useAuthContext } from "@/app/contexts/auth/context";
import { User } from "@/@types/user";
import { useTranslation } from "react-i18next";
import axios from "@/utils/axios";
import QRCode from "react-qr-code";
// ----------------------------------------------------------------------
const API_URL = import.meta.env.VITE_API_BASE_URL;
type QRGenerateResponse = {
  secret: string;
  //qrDataUrl: string;
  otpauth: string;
  user: User;
};

export default function Google2FASet() {
  const [qrUrl, setQrUrl] = useState<string>("");
  const [secret, setSecret] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuthContext();

  const { t } = useTranslation();

  const generateQR = async () => {
    try {
      

      const token = localStorage.getItem("authToken");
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
      console.log('qr data: ', response.data);
      setQrUrl(response.data.otpauth);
      //const otpUrl = decodeURIComponent(response.data.otpauth);
      //setQrUrl(otpUrl);
      setSecret(response.data.secret);
    } catch (err) {
      console.error(err);
      setError(t("nav.auth.qr_generate.failed_qr_generate"));
    }
  };

  return (
    <div className="w-full max-w-3xl 2xl:max-w-5xl">
      <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
        {t('nav.settings.google_2fa.google_authenticator')}
      </h5>
      <p className="dark:text-dark-200 mt-0.5 text-sm text-balance text-gray-500">
        {t('nav.settings.google_2fa.google_authenticator_description')}
      </p>
      <div className="dark:bg-dark-500 my-5 h-px bg-gray-200" />
      <div className="mt-5 sm:grid-cols-2 [&_.prefix]:pointer-events-none">
        <div className="flex flex-col items-center">
          {qrUrl && (
            <>
              <div className="p-4 bg-white rounded-xl shadow">
                <QRCode 
                    value={qrUrl} 
                    size={256} 
                    bgColor="#ffffff"
                    fgColor="#000000"
                />
              </div>
              <p className="mt-4 text-sm break-all text-gray-500">
                {t("nav.auth.qr_generate.backup_code")}:{" "}
                <strong>{secret}</strong>
              </p>
            </>
          )}
        </div>

        <div className="mt-5 flex flex-col items-center">
        {/* <Button className="min-w-[7rem]">Cancel</Button> */}
        <Button className="max-w-[12rem]" color="primary" onClick={generateQR}>
          {t('nav.settings.google_2fa.generate_qr_code')}
        </Button>
      </div>    
      </div>  
      
    </div>
  );
}
