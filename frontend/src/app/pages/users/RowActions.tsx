// Import Dependencies
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
  TransitionChild,
  DialogPanel,
  DialogTitle,
  Dialog,
} from "@headlessui/react";
import {
  EllipsisHorizontalIcon,
  EnvelopeIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";
import { useCallback, useState, useRef, Fragment, useEffect } from "react";
import { Row, Table } from "@tanstack/react-table";
import { useDisclosure } from "@/hooks";
// Local Imports
import {
  ConfirmModal,
  type ConfirmMessages,
} from "@/components/shared/ConfirmModal";
import { Button, GhostSpinner, Input, Select } from "@/components/ui";
import { type User, FormData, roleData } from './data';
import { useTranslation } from "react-i18next";
import { Listbox } from "@/components/shared/form/StyledListbox";
import { CompanyValue } from "../stores/data";
import { toast } from "sonner";
import { Controller, useForm } from "react-hook-form";
import axios from "axios";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ErrorModalOnly } from "@/components/customize/ErrorModalOnly";
import i18n from "@/i18n/config";
// ----------------------------------------------------------------------
const API_URL = import.meta.env.VITE_API_BASE_URL;



function useConfirmMessages(): ConfirmMessages {
  const { t } = useTranslation();

  return {
    pending: {
      title: t('nav.common.deleteTitle'),
      description: t("nav.user.deleteConfirm"),
      actionText: t('nav.common.delete')
    },
    success: {
      title: t("nav.user.deleted"),
    },
  };
}

export function RowActions({
  row,
  table,
}: {
  row: Row<User>;
  table: Table<User>;
}) {
  const [isOpen, { open, close }] = useDisclosure(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [deleteError, setDeleteError] = useState(false);
  const { t } = useTranslation();

  const confirmMessages = useConfirmMessages();
  const spinner = <GhostSpinner variant="soft" className="size-4 border-2" />;

  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const saveRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [companyId, setCompanyId] = useState(0);
  const [companies, setCompanies] = useState<CompanyValue[]>([]);

  // useEffect(() => {
  //   if (companies.length > 0 && row.original.company) {
  //     const match = companies.find(c => c.name === row.original.company);
  //     if (match) {
  //       setCompanyId(match.id); // ✅ sets correct ID in form
  //     }
  //   }
  // }, [companies, row.original.company]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<FormData>();

  const closeModal = () => {
    setDeleteModalOpen(false);
  };

  const openModal = () => {
    setDeleteModalOpen(true);
    setDeleteError(false);
    setDeleteSuccess(false);
  };

  const handleDeleteRows = useCallback(async () => {
    try {
      setConfirmDeleteLoading(true);
      const delStatus: any = await deleteUser(row.original.id);
      console.log("delStatus: ", delStatus);
      setTimeout(() => {
        table.options.meta?.deleteRow?.(row);
        setDeleteSuccess(true);
        setConfirmDeleteLoading(false);
      }, 1000);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    } catch (error: any) {
      setConfirmDeleteLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [row]);

  const state = deleteError ? "error" : deleteSuccess ? "success" : "pending";

   const formOption = {
    username: { required: t('nav.user.username_required') },
    company_id: {},
    email: { required: t('nav.user.email_required') },
    role: { required: t('nav.user.role_required') },
    phone_number: { required: t('nav.user.phone_number_required') },
    ip_address: { required: t('nav.user.ip_address_required') },
    enable_google2fa: { },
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

      console.log("company list response : ", response.data, response.status);
      const company_data: CompanyValue[] = await response.data;

      setCompanies(company_data);
    } catch (err: any) {
      setCompanies([]);
    }
  };

  const openEditModal = async () => {
    //await fetchCompanies();

    // if (companies.length > 0 && row.original.company) {
    //   const match = companies.find((c) => c.name === row.original.company);
    //   if (match) {
    //     console.log('row.original.company', row.original.company)
    //     setCompanyId(match.id); // ✅ sets correct ID in form
    //   }
    // }
    open();
  };

  const updateUser = async (data: FormData) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      
      const submitData = {
        id: row.original.id,
        username: data.username,
        //company_id: data.company_id,
        email: data.email,
        role: data.role,
        phone_number: data.phone_number,
        ip_address: data.ip_address,
        enable_google2fa: data.enable_google2fa,
        password: data.password,
        password_confirm: data.password_confirm
      };

      //console.log("submit data", submitData);

      const response = await axios.post(
        `${API_URL}/user/update`,
        submitData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Accept-Language": i18n.language,
          },
          withCredentials: true,
        },
      );

      //console.log("User updated:", response.data);
      return response.data;
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const message = error.response?.data?.message || "Something went wrong";

        if (status === 409) {
          throw new Error("Account already exists");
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

  const deleteUser = async (id: string) => {
    try {
      const token = localStorage.getItem("authToken");

      const response = await axios.get(`${API_URL}/user/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Accept-Language": i18n.language,
        },
        withCredentials: true,
      });

      toast.success("User deleted successfully!");
      return response.data;
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to delete company";
        toast.error(message);
        throw new Error(message);
      }
      toast.error(t('nav.account.network_error'));
      throw new Error(t('nav.account.network_error'));
    }
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);

    try {
      const updatedUser: any = await updateUser(data);
      //console.log("updatedUser: ", updatedUser);
      // ✅ redirect after success
      close();

      setTimeout(() => {
        table.options.meta?.updateData?.(
          row.index,
          "name",
          updatedUser.username || '',
        );
        table.options.meta?.updateData?.(
          row.index,
          "company",
          updatedUser.company.name || '',
        );
        table.options.meta?.updateData?.(
          row.index,
          "email",
          updatedUser.email || '',
        );
        table.options.meta?.updateData?.(
          row.index,
          "role",
          updatedUser.role || '',
        );
        table.options.meta?.updateData?.(
          row.index,
          "phone",
          updatedUser.phone_number || '',
        );
        table.options.meta?.updateData?.(
          row.index,
          "ip_address",
          updatedUser.ip_address || '',
        );
        table.options.meta?.updateData?.(
          row.index,
          "status",
          updatedUser.enable_google2fa || false,
        );
        toast.success(t('nav.user.user_data_updated'));
        setLoading(false);
      }, 1000);
    } catch (err: any) {
      setShowError(true);
      setErrorMessage(err.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  };

  return (
    <>
      <div className="flex justify-center">
        <Button variant="flat" isIcon className="size-7 rounded-full">
          <UserIcon className="size-4.5" />
        </Button>
        <Button variant="flat" isIcon className="size-7 rounded-full">
          <EnvelopeIcon className="size-4.5" />
        </Button>
        <Menu as="div" className="relative inline-block text-left">
          <MenuButton
            as={Button}
            variant="flat"
            isIcon
            className="size-7 rounded-full"
          >
            <EllipsisHorizontalIcon className="size-4.5" />
          </MenuButton>
          <Transition
            as={MenuItems}
            anchor={{
              to: "bottom end",
            }}
            enter="transition ease-out"
            enterFrom="opacity-0 translate-y-2"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-2"
            className="dark:border-dark-500 dark:bg-dark-750 absolute z-100 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 outline-hidden focus-visible:outline-hidden dark:shadow-none"
          >
            <MenuItem>
              {({ focus }) => (
                <button
                  className={clsx(
                    "flex h-9 w-full items-center space-x-3 px-3 tracking-wide outline-hidden transition-colors",
                    focus &&
                      "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                  )}
                >
                  <EyeIcon className="size-4.5 stroke-1" />
                  <span>{t('nav.common.view')}</span>
                </button>
              )}
            </MenuItem>
            <MenuItem>
              {({ focus }) => (
                <button
                  onClick={openEditModal}
                  className={clsx(
                    "flex h-9 w-full items-center space-x-3 px-3 tracking-wide outline-hidden transition-colors",
                    focus &&
                      "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                  )}
                >
                  <PencilIcon className="size-4.5 stroke-1" />
                  <span>{t('nav.common.edit')}</span>
                </button>
              )}
            </MenuItem>
            <MenuItem>
              {({ focus }) => (
                <button
                  onClick={openModal}
                  className={clsx(
                    "this:error text-this dark:text-this-light flex h-9 w-full items-center space-x-3 px-3 tracking-wide outline-hidden transition-colors",
                    focus && "bg-this/10 dark:bg-this-light/10",
                  )}
                >
                  <TrashIcon className="size-4.5 stroke-1" />
                  <span>{t('nav.common.delete')}</span>
                </button>
              )}
            </MenuItem>
          </Transition>
        </Menu>
      </div>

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
                  {t("nav.user.edit_user")}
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
                <div className="flex flex-col flex-1 px-4 py-4 sm:px-5 max-h-[80vh] overflow-y-auto">
                  <div className="mt-1 space-y-1">
                    <Input
                      placeholder={t("nav.user.enter_user_name")}
                      label={t("nav.user.user_name")}
                      {...register("username", formOption.username)}
                      error={errors?.username && errors.username.message}
                      defaultValue={row.original.name}
                    />
                    <Input
                      placeholder={t("nav.user.enter_user_email")}
                      label={t("nav.user.email")}
                      {...register("email", formOption.email)}
                      type="email"
                      error={errors?.email && errors.email.message}
                      defaultValue={row.original.email}
                    />
                    {/* <Controller
                      defaultValue={companyId}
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
                          placeholder={t('nav.user.select_company')}
                          displayField="name"
                          error={errors?.company_id?.message}
                        />
                      )}
                      control={control}
                      name="company_id"
                    /> */}
                    <Input
                      defaultValue={row.original.phone}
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
                      defaultValue={row.original.role}
                      rules={formOption.role}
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
                      defaultValue={row.original.ip_address}
                      placeholder={t("nav.user.ip_address")}
                      label={t("nav.user.ip_address")}
                      {...register("ip_address", formOption.ip_address)}
                      error={errors?.ip_address && errors.ip_address.message}
                    />

                    <Controller
                      name="enable_google2fa"
                      control={control}
                      defaultValue={row.original.status} // boolean default
                      rules={formOption.enable_google2fa}
                      render={({ field }) => (
                        <Select
                          label={t('nav.user.google_2fa')}
                          data={['Active', 'Inactive']}
                          value={field.value ? "Active" : "Inactive"} // map boolean → string
                          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                            field.onChange(e.target.value === "Active"); // string → boolean
                          }}
                          onBlur={field.onBlur}
                          error={errors?.enable_google2fa && errors.enable_google2fa.message}                      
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
      <ConfirmModal
        show={deleteModalOpen}
        onClose={closeModal}
        messages={confirmMessages}
        onOk={handleDeleteRows}
        confirmLoading={confirmDeleteLoading}
        state={state}
      />
    </>
  );
}
