import * as Yup from 'yup';
import { useTranslation } from "react-i18next";

export interface AuthFormValues {
    username: string
    password: string
}

export const useSchema = () => {
  const { t } = useTranslation();

  return Yup.object().shape({
    username: Yup.string()
      .trim()
      .required(t("nav.auth.login.username_required")), // translation key
    password: Yup.string()
      .trim()
      .required(t("nav.auth.login.password_required")),
  });
};