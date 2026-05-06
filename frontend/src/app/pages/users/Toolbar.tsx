// Import Dependencies
import {
  //ChevronUpDownIcon,
  MagnifyingGlassIcon,
  //PrinterIcon,
} from "@heroicons/react/24/outline";
//import { TbUpload } from "react-icons/tb";
import clsx from "clsx";
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
  Dialog,
  DialogPanel,
  DialogTitle,
  TransitionChild,
} from "@headlessui/react";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import { Table } from "@tanstack/react-table";
import { CSSProperties, Fragment, useRef, useState } from "react";

import { XMarkIcon } from "@heroicons/react/24/outline";
// Local Imports
import { Button, GhostSpinner, Input, Select } from "@/components/ui";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
//import { TableConfig } from "./TableConfig";
import { rolesOptions, User, FormData, roleData } from "./data";
import { RoleFilter } from "./RoleFilter";
//import { ItemViewTypeSelect } from "@/components/shared/table/ItemViewTypeSelect";

import { Listbox } from "@/components/shared/form/StyledListbox";

import { useTranslation } from "react-i18next";
import { useDisclosure } from "@/hooks";
import { ErrorModalOnly } from "@/components/customize/ErrorModalOnly";
import { Controller, useForm } from "react-hook-form";
import { CompanyValue } from "../stores/data";
import axios from "axios";
import { TbUser } from "react-icons/tb";
import { PlusIcon } from "@heroicons/react/24/solid";
import i18n from "@/i18n/config";
// ----------------------------------------------------------------------

const API_URL = import.meta.env.VITE_API_BASE_URL;

export function Toolbar({ table, addUser }: { table: Table<User>, addUser: (newUserData: User) => void; }) {
  const [isOpen, { open, close }] = useDisclosure(false);
  const { t } = useTranslation();
  const { isXs } = useBreakpointsContext();
  const isFullScreenEnabled = table.getState().tableSettings?.enableFullScreen;
  const spinner = <GhostSpinner variant="soft" className="size-4 border-2" />;

  const [loading, setLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [companies, setCompanies] = useState<CompanyValue[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<FormData>();

  const saveRef = useRef(null);

  const fetchCompanies = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response: any = await axios.post(
        `${API_URL}/company/all`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Accept-Language": i18n.language,
          },
          withCredentials: true, // if backend uses cookies
        },
      );

      if (response.status > 201) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      //console.log("company list response : ", response.data, response.status);
      const company_data: CompanyValue[] = await response.data;

      setCompanies(company_data);
    } catch (err: any) {
      setCompanies([]);
    }
  };

  const openNewModal = async () => {
    //await fetchCompanies();
    reset({
      username: "",
      email: "",
      phone_number: "",
      role: "admin", // 👈 default role
      ip_address: "",
      enable_google2fa: false, // 👈 default boolean
      password: "",
      password_confirm: "",
    });
    open();
  };

  const createUser = async (data: FormData) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.post(`${API_URL}/user/create`, data, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "Accept-Language": i18n.language,
        },
        withCredentials: true,
      });

      //console.log("User created:", response.data);
      return response.data;
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const message = error.response?.data?.message || "Something went wrong";

        if (status === 409) {
          throw new Error("User already exists");
        } else if (status === 401) {
          throw new Error("Unauthorized. Please log in again.");
        } else {
          throw new Error(message);
        }
      }
      throw new Error(t('nav.account.network_error'));
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    console.log("form data:", data);
    try {
      const newUser = await createUser(data);
      console.log("newUser: ", newUser);
      // ✅ redirect after success
      addUser(newUser);
      close();
      //navigate("/users", { state: { refresh: true } });
    } catch (err: any) {
      setShowError(true);
      setErrorMessage(err.message);
    }
  };

  const formOption = {
    username: { required: t('nav.user.username_required') },
    company_id: {},
    email: { required: t('nav.user.email_required') },
    role: { required: t('nav.user.role_required') },
    phone_number: { required: t('nav.user.phone_number_required') },
    ip_address: { required: t('nav.user.ip_address_required') },
    enable_google2fa: { required: t('nav.user.enable_google2fa_required') },
    password: {
      required: t('nav.user.password_required'),
      pattern: {
        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
        message: t('nav.user.password_rule'),
      },
    },
    password_confirm: {
      required: t('nav.user.password_confirm_required'),
      validate: (value: string, formValues: FormData) =>
        value === formValues.password || t('nav.user.password_not_match'),
    },
  };

  return (
    <div className="table-toolbar">
      <div
        className={clsx(
          "transition-content flex items-center justify-between space-x-4",
          isFullScreenEnabled ? "px-4 sm:px-5" : "px-(--margin-x) pt-4",
        )}
      >
        <div className="mb-4 flex min-w-0 items-center gap-1">
          <div>
            <TbUser className="size-6" />
          </div>

          <h2 className="dark:text-dark-50 truncate text-xl font-medium tracking-wide text-gray-800">
            {t("nav.user.user")}
          </h2>
        </div>
        {isXs ? (
          <Menu as="div" className="relative inline-block text-left">
            <MenuButton
              as={Button}
              variant="flat"
              className="size-8 shrink-0 rounded-full p-0"
            >
              <EllipsisHorizontalIcon className="size-4.5" />
            </MenuButton>
            <Transition
              as={MenuItems}
              enter="transition ease-out"
              enterFrom="opacity-0 translate-y-2"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-2"
              className="dark:border-dark-500 dark:bg-dark-700 absolute z-100 mt-1.5 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 outline-hidden focus-visible:outline-hidden ltr:right-0 rtl:left-0 dark:shadow-none"
            >
              <MenuItem>
                {({ focus }) => (
                  <button
                    className={clsx(
                      "flex h-9 w-full items-center px-3 tracking-wide outline-hidden transition-colors",
                      focus &&
                        "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                    )}
                    onClick={openNewModal}
                  >
                    <span>{t("nav.common.add_new")}</span>
                  </button>
                )}
              </MenuItem>             
            </Transition>
          </Menu>
        ) : (
          <div className="flex space-x-2">
            <Button
              variant="outlined"
              className="h-8 space-x-2 rounded-md px-3 text-xs"
              onClick={openNewModal}
            >
              <PlusIcon className="size-4" />
              <span>{t("nav.common.add_new")}</span>
            </Button>
          </div>
        )}
      </div>

      {isXs ? (
        <>
          <div
            className={clsx(
              "flex space-x-2 pt-4 [&_.input-root]:flex-1",
              isFullScreenEnabled ? "px-4 sm:px-5" : "px-(--margin-x)",
            )}
          >
            <SearchInput table={table} />
            {/* <TableConfig table={table} />
            <ItemViewTypeSelect table={table} /> */}
          </div>
          <div
            className={clsx(
              "hide-scrollbar flex shrink-0 space-x-2 overflow-x-auto pt-4 pb-1",
              isFullScreenEnabled ? "px-4 sm:px-5" : "px-(--margin-x)",
            )}
          >
            {table.getColumn("role") && (
              <RoleFilter
                column={table.getColumn("role")!}
                options={rolesOptions}
              />
            )}
          </div>
        </>
      ) : (
        <div
          className={clsx(
            "custom-scrollbar transition-content flex justify-between space-x-4 overflow-x-auto pt-4 pb-1",
            isFullScreenEnabled ? "px-4 sm:px-5" : "px-(--margin-x)",
          )}
          style={
            {
              "--margin-scroll": isFullScreenEnabled
                ? "1.25rem"
                : "var(--margin-x)",
            } as CSSProperties
          }
        >
          {table.getColumn("role") && (
            <RoleFilter
              column={table.getColumn("role")!}
              options={rolesOptions}
            />
          )}

          <div className="flex shrink-0 space-x-2">
            <SearchInput table={table} />
            {/* <TableConfig table={table} />
            <ItemViewTypeSelect table={table} /> */}
          </div>
        </div>
      )}

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-5"
          onClose={close}
          initialFocus={saveRef}
        >
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="absolute inset-0 bg-gray-900/50 backdrop-blur transition-opacity dark:bg-black/30" />
          </TransitionChild>

          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <DialogPanel className="dark:bg-dark-700 relative flex w-full max-w-lg origin-top flex-col overflow-hidden rounded-lg bg-white transition-all duration-300">
              <div className="dark:bg-dark-800 flex items-center justify-between rounded-t-lg bg-gray-200 px-4 py-3 sm:px-5">
                <DialogTitle
                  as="h3"
                  className="dark:text-dark-100 text-base font-medium text-gray-800"
                >
                  {t("nav.user.add_user")}
                </DialogTitle>
                <Button
                  onClick={close}
                  variant="flat"
                  isIcon
                  className="size-7 rounded-full ltr:-mr-1.5 rtl:-ml-1.5"
                >
                  <XMarkIcon className="size-4.5" />
                </Button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex max-h-[80vh] flex-1 flex-col overflow-y-auto px-4 py-4 sm:px-5">
                  <div className="mt-1 space-y-2">
                    <Input
                      placeholder={t("nav.user.enter_user_name")}
                      label={t("nav.user.user_name")}
                      {...register("username", formOption.username)}
                      error={errors?.username && errors.username.message}
                    />
                    <Input
                      placeholder={t("nav.user.enter_user_email")}
                      label={t("nav.user.email")}
                      {...register("email", formOption.email)}
                      type="email"
                      error={errors?.email && errors.email.message}
                    />
                    {/* <Controller
                      render={({ field }) => (
                        <Listbox
                          data={companies}
                          value={
                            companies.find((com) => com.id === field.value) ||
                            null
                          }
                          onChange={(val) => field.onChange(val.id)}
                          name={field.name}
                          label={t("nav.company.company")}
                          placeholder={t("nav.user.select_company")}
                          displayField="name"
                          error={errors?.company_id?.message}
                        />
                      )}
                      control={control}
                      name="company_id"
                    /> */}
                    <Input
                      placeholder={t("nav.user.phone_number")}
                      label={t("nav.user.phone_number")}
                      {...register("phone_number", formOption.phone_number)}
                      error={
                        errors?.phone_number && errors.phone_number.message
                      }
                    />
                    <Controller
                      name="role"
                      control={control}
                      defaultValue="admin"
                      render={({ field }) => (
                        <Select
                          label={t("nav.user.select_role")}
                          data={roleData}
                          value={field.value}
                          onChange={field.onChange} // ✅ react-hook-form controlled
                          onBlur={field.onBlur}
                          error={errors?.role && errors.role.message}
                        />
                      )}
                    />

                    <Input
                      placeholder={t("nav.user.ip_address")}
                      label={t("nav.user.ip_address")}
                      {...register("ip_address", formOption.ip_address)}
                      error={errors?.ip_address && errors.ip_address.message}
                    />

                    <Controller
                      name="enable_google2fa"
                      control={control}
                      defaultValue={false} // boolean default
                      render={({ field }) => (
                        <Select
                          label={t("nav.user.google_2fa")}
                          data={["Active", "Inactive"]}
                          value={field.value ? "Active" : "Inactive"} // map boolean → string
                          onChange={(
                            e: React.ChangeEvent<HTMLSelectElement>,
                          ) => {
                            field.onChange(e.target.value === "Active"); // string → boolean
                          }}
                          onBlur={field.onBlur}
                          error={
                            errors?.enable_google2fa &&
                            errors.enable_google2fa.message
                          }
                        />
                      )}
                    />

                    <Input
                      placeholder={t("nav.user.password")}
                      label={t("nav.user.password")}
                      {...register("password", formOption.password)}
                      error={errors?.password && errors.password.message}
                      type="password"
                    />

                    <Input
                      placeholder={t("nav.user.password_confirm")}
                      label={t("nav.user.password_confirm")}
                      {...register(
                        "password_confirm",
                        formOption.password_confirm,
                      )}
                      error={
                        errors?.password_confirm &&
                        errors.password_confirm.message
                      }
                      type="password"
                    />
                  </div>
                  <div className="mt-4 space-x-3 text-end">
                    <Button
                      onClick={close}
                      variant="outlined"
                      className="min-w-[7rem] rounded-full"
                    >
                      {t("nav.common.cancel")}
                    </Button>
                    <Button
                      color="primary"
                      ref={saveRef}
                      className="min-w-[7rem] rounded-full"
                      type="submit"
                    >
                      {loading && spinner}
                      <span>{t("nav.company.save")}</span>
                    </Button>
                  </div>
                </div>
              </form>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>

      <ErrorModalOnly
        show={showError}
        description={errorMessage}
        onClose={() => setShowError(false)}
      />
    </div>
  );
}

function SearchInput({ table }: { table: Table<User> }) {
  const { t } = useTranslation();
  return (
    <Input
      value={table.getState().globalFilter}
      onChange={(e: any) => table.setGlobalFilter(e.target.value)}
      prefix={<MagnifyingGlassIcon className="size-4" />}
      classNames={{
        root: "shrink-0",
        input: "ring-primary-500/50 text-xs focus:ring-3",
      }}
      placeholder={t("nav.common.search_keywords")}
    />
  );
}
