// Import Dependencies
import { LockClosedIcon  } from "@heroicons/react/24/outline";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

// Local Imports
import { Button, Input, GhostSpinner } from "@/components/ui";
import { TbKey } from "react-icons/tb";
import { useTranslation } from "react-i18next";
import { useDisclosure } from "@/hooks";
import { toast } from "sonner";
import axios from "axios";
import { useForm } from "react-hook-form";
import { ErrorModalOnly } from "@/components/customize/ErrorModalOnly";
// ----------------------------------------------------------------------
interface FormValue {
    password: string;
    password_confirm: string;
};

const API_URL = import.meta.env.VITE_API_BASE_URL;


export default function PasswordSet() {
  const { t } = useTranslation();
  const [show, { toggle }] = useDisclosure();
  const [loading, setLoading] = useState(false);
  const spinner = <GhostSpinner variant="soft" className="size-4 border-2" />;

  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
    } = useForm<FormValue>({
    defaultValues: {
        password: '',
        password_confirm: ''
    },
    });
  

  const formOption = {
    password: {
        required: t('nav.user.password_required'),
        pattern: {
        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
        message: t('nav.user.password_rule'),
        },
    },
    password_confirm: {
        required: t('nav.user.password_confirm_required'),
        validate: (value: string, formValues: FormValue) =>
        value === formValues.password || t('nav.user.password_not_match'),
    },
  };

  const onSubmit = async (data: FormValue) => {
    setLoading(true);
    console.log("form data:", data);
    try {
      const token = localStorage.getItem("authToken");
        if (!token) throw new Error("Missing auth token");

        const response = await axios.post(
        `${API_URL}/user/change_password`,
        data,
        {
            headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
        },
        );

      const result = response.data;
      console.log('passwor change: ', result);
      toast.success("Password changed successfully");
    } catch (err: any) {
      setShowError(true);
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl 2xl:max-w-5xl">
      <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
        {t("nav.settings.password_page.your_password")}
      </h5>
      <p className="dark:text-dark-200 mt-0.5 text-sm text-balance text-gray-500">
        {t("nav.settings.password_page.change_your_password")}
      </p>
      <div className="dark:bg-dark-500 my-5 h-px bg-gray-200" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 [&_.prefix]:pointer-events-none">
          <Input
            {...register("password", formOption.password)}
            label={t("nav.settings.password_page.new_password")}
            type={show ? "text" : "password"}
            error={errors?.password?.message}
            placeholder={t("nav.settings.password_page.new_password")}
            prefix={<LockClosedIcon className="size-4.5" />}
            suffix={
              <Button
                variant="flat"
                className="pointer-events-auto size-6 shrink-0 rounded-full p-0"
                onClick={toggle}
              >
                {show ? (
                  <EyeSlashIcon className="dark:text-dark-200 size-4.5 text-gray-500" />
                ) : (
                  <EyeIcon className="dark:text-dark-200 size-4.5 text-gray-500" />
                )}
              </Button>
            }
          />
          <Input
            {...register("password_confirm", formOption.password_confirm)}
            error={errors?.password_confirm?.message}
            placeholder={t("nav.settings.password_page.confirm_password")}
            label={t("nav.settings.password_page.confirm_password")}
            className="rounded-xl"
            prefix={<TbKey className="size-4.5" />}
            type="password"
          />
        </div>
        <div className="mt-8 flex justify-end space-x-3">
          {/* <Button className="min-w-[7rem]">Cancel</Button> */}
          <Button className="min-w-[7rem]" color="primary" type="submit">
            {loading && spinner}
            <span> {t("nav.settings.update")}</span>
          </Button>
        </div>
      </form>

      <ErrorModalOnly
        show={showError}
        description={errorMessage}
        onClose={() => setShowError(false)}
        />
    </div>
  );
}
