// Import Dependencies
import { PhoneIcon } from "@heroicons/react/20/solid";
import { EnvelopeIcon, UserIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
//import { HiPencil } from "react-icons/hi";

// Local Imports
//import { PreviewImg } from "@/components/shared/PreviewImg";
import { 
  //Avatar, 
  Button, 
  Input, 
  //Upload, 
  GhostSpinner 
} from "@/components/ui";
import { useTranslation } from "react-i18next";
import { useAuthContext } from "@/app/contexts/auth/context";
import { useForm } from "react-hook-form";
import { ErrorModalOnly } from "@/components/customize/ErrorModalOnly";
import { toast } from "sonner";
// ----------------------------------------------------------------------

interface FormValue {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
};


export default function General() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  //const [avatar, setAvatar] = useState<File | null>(null);
  const { user, updateProfile } = useAuthContext();
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const spinner = <GhostSpinner variant="soft" className="size-4 border-2" />;

  const {
      register,
      reset,
      handleSubmit,
      formState: { errors },
    } = useForm<FormValue>({
      defaultValues: {
        username: user?.name || '',
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        email: user?.email || '',
        phone_number: user?.phone_number || '',
      },
    });

  
  const onSubmit = async (data: FormValue) => {
    setLoading(true);
    console.log("form data:", data);
    try {
      await updateProfile(data);
      toast.success("Profile updated successfully");
    } catch (err: any) {
      setShowError(true);
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  const formOption = {
    username: { required: t("nav.settings.username_required") },
    first_name: {},
    last_name: {},
    email: { required: t("nav.settings.email_required") },
    phone_number: { required: t("nav.settings.phone_number_required") },
  };

  //console.log('user: ', user);

  return (
    <div className="w-full max-w-3xl 2xl:max-w-5xl">
      <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
        {t('nav.settings.profile')}
      </h5>
      <p className="dark:text-dark-200 mt-0.5 text-sm text-balance text-gray-500">
        {t('nav.settings.update_your_profile')}
      </p>
      <div className="dark:bg-dark-500 my-5 h-px bg-gray-200" />
      {/* <div className="mt-4 flex flex-col space-y-1.5">
        <span className="dark:text-dark-100 text-base font-medium text-gray-800">
          Avatar
        </span>
        <Avatar
          size={20}
          imgComponent={PreviewImg}
          imgProps={{ file: avatar } as any}
          src="/images/avatar/avatar-20.jpg"
          classNames={{
            root: "ring-primary-600 dark:ring-primary-500 dark:ring-offset-dark-700 rounded-xl ring-offset-[3px] ring-offset-white transition-all hover:ring-3",
            display: "rounded-xl",
          }}
          indicator={
            <div className="dark:bg-dark-700 absolute right-0 bottom-0 -m-1 flex items-center justify-center rounded-full bg-white">
              {avatar ? (
                <Button
                  onClick={() => setAvatar(null)}
                  isIcon
                  className="size-6 rounded-full"
                >
                  <XMarkIcon className="size-4" />
                </Button>
              ) : (
                <Upload
                  name="avatar"
                  onChange={(files) => setAvatar(files[0])}
                  accept="image/*"
                >
                  {({ ...props }) => (
                    <Button isIcon className="size-6 rounded-full" {...props}>
                      <HiPencil className="size-3.5" />
                    </Button>
                  )}
                </Upload>
              )}
            </div>
          }
        />
      </div> */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 [&_.prefix]:pointer-events-none">
          <Input
            {...register("username", formOption.username)}
            placeholder={t("nav.settings.username")}
            label={t("nav.settings.username")}
            className="rounded-xl"
            prefix={<UserIcon className="size-4.5" />}
            defaultValue={user?.name ? user?.name : ''}
            error={errors?.username?.message}
          />
          <Input
            {...register("email", formOption.email)}
            placeholder={t("nav.settings.email")}
            label={t("nav.settings.email")}
            className="rounded-xl"
            prefix={<EnvelopeIcon className="size-4.5" />}
            defaultValue={user?.name ? user?.email : ''}
            error={errors?.email?.message}
            type="email"
          />
          <Input
            {...register("first_name", formOption.first_name)}
            placeholder={t("nav.settings.first_name")}
            label={t("nav.settings.first_name")}
            className="rounded-xl"
            prefix={<UserIcon className="size-4.5" />}
            defaultValue={user?.first_name ? user?.first_name : ''}
            error={errors?.first_name?.message}
          />
          <Input
            {...register("last_name", formOption.last_name)}
            placeholder={t("nav.settings.last_name")}
            label={t("nav.settings.last_name")}
            className="rounded-xl"
            prefix={<UserIcon className="size-4.5" />}
            defaultValue={user?.last_name ? user?.last_name : ''}
            error={errors?.last_name?.message}
          />
          <Input
            {...register("phone_number", formOption.phone_number)}
            placeholder="Phone Number"
            label={t("nav.settings.phone_number")}
            className="rounded-xl"
            prefix={<PhoneIcon className="size-4.5" />}
            defaultValue={user?.phone_number ? user?.phone_number : ''}
            error={errors?.phone_number?.message}
          />
        </div>
        <div className="mt-8 flex justify-end space-x-3">
          <Button className="min-w-[7rem]">{t("nav.common.cancel")}</Button>
          <Button className="min-w-[7rem]" color="primary" type="submit">
            {loading && spinner}
            <span> {t('nav.company.save')}</span>
          </Button>
        </div>
      </form>

      <ErrorModalOnly
          show={showError}
          description={errorMessage}
          onClose={() => setShowError(false)}
        />
      {/* <div className="dark:bg-dark-500 my-7 h-px bg-gray-200" />
      <div>
        <div>
          <p className="dark:text-dark-100 text-base font-medium text-gray-800">
            Linked Accounts
          </p>
          <p className="mt-0.5">
            Manage your linked accounts and their permissions.
          </p>
        </div>
        <div>
          <div className="mt-4 flex items-center justify-between space-x-2">
            <div className="flex min-w-0 items-center space-x-4">
              <div className="size-12">
                <img
                  className="h-full w-full"
                  src="/images/logos/google.svg"
                  alt="logo"
                />
              </div>
              <p className="truncate font-medium">Sign In with Google</p>
            </div>
            <Button
              className="text-xs-plus h-8 rounded-full px-3"
              variant="outlined"
            >
              Connect
            </Button>
          </div>
          <div className="mt-4 flex items-center justify-between space-x-2">
            <div className="flex min-w-0 items-center space-x-4">
              <div className="size-12">
                <img
                  className="h-full w-full"
                  src="/images/logos/github-round.svg"
                  alt="logo"
                />
              </div>
              <p className="truncate font-medium">Sign In with Github</p>
            </div>
            <Button
              className="text-xs-plus h-8 rounded-full px-3"
              variant="outlined"
            >
              Connect
            </Button>
          </div>
          <div className="mt-4 flex items-center justify-between space-x-2">
            <div className="flex min-w-0 items-center space-x-4">
              <div className="size-12">
                <img
                  className="h-full w-full"
                  src="/images/logos/instagram-round.svg"
                  alt="logo"
                />
              </div>
              <p className="truncate font-medium">Sign In with Instagram</p>
            </div>
            <Button
              className="text-xs-plus h-8 rounded-full px-3"
              variant="outlined"
            >
              Connect
            </Button>
          </div>
          <div className="mt-4 flex items-center justify-between space-x-2">
            <div className="flex min-w-0 items-center space-x-4">
              <div className="size-12">
                <img
                  className="h-full w-full"
                  src="/images/logos/discord-round.svg"
                  alt="logo"
                />
              </div>
              <p className="truncate font-medium">Sign In with Discord</p>
            </div>
            <Button
              className="text-xs-plus h-8 rounded-full px-3"
              variant="outlined"
            >
              {" "}
              Connect
            </Button>
          </div>
        </div>
      </div> */}
    </div>
  );
}
