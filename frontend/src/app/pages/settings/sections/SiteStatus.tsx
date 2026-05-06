// Import Dependencies
import { TbUpload } from "react-icons/tb";
import { useEffect, useRef, useState } from "react";
import { Listbox } from "@/components/shared/form/StyledListbox";

import { Button, Input, Upload, GhostSpinner, Card, Switch } from "@/components/ui";
import { useTranslation } from "react-i18next";
import { useForm, Controller } from "react-hook-form";
import { ErrorModalOnly } from "@/components/customize/ErrorModalOnly";
import { toast } from "sonner";
import clsx from "clsx";
import Cleave from "cleave.js/react";
import { PostCard } from "./PostCard";
import { PostAudit } from "./data";
import { CompanyData } from "../../accounts/data";
import axios from "axios";
import { PaperClipIcon, XMarkIcon } from "@heroicons/react/20/solid";
// ----------------------------------------------------------------------

interface FormValue {
  ip_address: string;
  company_id: number;
}

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function SiteStatus() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [companies, setCompanies] = useState<CompanyData[]>([]);

  const [checked, setChecked] = useState(false);
  const [dbFile, setDBFile] = useState<File | null>(null);
  //const [avatar, setAvatar] = useState<File | null>(null);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const spinner = <GhostSpinner variant="soft" className="size-4 border-2" />;

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<FormValue>({
    defaultValues: {
      ip_address: "",
      company_id: 0,
    },
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const onSubmit = async (data: FormValue) => {
    setLoading(true);
    console.log("form data:", data);
    try {
      toast.success("Profile updated successfully");
    } catch (err: any) {
      setShowError(true);
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDisableSite = async () => {
    setLoading(true);
    try {
    } catch (err: any) {
    } finally {
      setLoading(false);
    }
  };

  const handleDBUpload = async () => {

  }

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
          },
          withCredentials: true, // if backend uses cookies
        },
      );

      if (response.status > 201) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const company_data: CompanyData[] = await response.data;
      setCompanies(company_data);
    } catch (err: any) {
      setCompanies([]);
    }
  };

  const formOption = {
    ip_address: { required: t("nav.user.ip_address_required") },
    company_id: { required: t("nav.user.company_required") },
  };

  const filteredPosts: PostAudit[] = [
    {
      uid: "1",
      start_time: "22:00",
      end_time: "11:00",
    },
    {
      uid: "2",
      start_time: "22:00",
      end_time: "11:00",
    },
  ];

  return (
    <div className="w-full max-w-3xl 2xl:max-w-5xl">
      <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
        {t("nav.settings.site_status.title")}
      </h5>
      <div className="dark:bg-dark-500 my-5 h-px bg-gray-200" />
      <Card className={clsx("relative flex grow flex-col p-4")}>
        <div className="table-wrapper min-w-full grow overflow-x-auto">
          <Button
            className="w-full"
            color="warning"
            type="button"
            onClick={handleDisableSite}
          >
            {loading && spinner}
            <span> {t("nav.settings.site_status.disable_site")}</span>
          </Button>
        </div>
      </Card>

      <Card className={clsx("relative mt-4 flex grow flex-col p-4")}>
        <div className="table-wrapper min-w-full grow overflow-x-auto">
          <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
            {t("nav.settings.site_status.disable_time_for_audit")}
          </h5>

          <div className="grid grid-cols-[30%_30%_35%] items-end gap-1">
            <Input
              classNames={{ root: "mt-0" }}
              placeholder="HH:mm"
              component={Cleave}
              options={{
                time: true,
                timePattern: ["h", "m"],
              }}
              label={t("nav.settings.site_status.start")}
            />

            <Input
              classNames={{ root: "mt-0" }}
              placeholder="HH:mm"
              component={Cleave}
              options={{
                time: true,
                timePattern: ["h", "m"],
              }}
              label={t("nav.settings.site_status.end")}
            />

            <Button className="max-w-60" color="primary" type="button">
              {loading && spinner}
              <span>{t("nav.common.add_new")}</span>
            </Button>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {filteredPosts.map((post, index) => (
            <PostCard key={post.uid ?? index} {...post} />
          ))}
        </div>
      </Card>

      <Card className={clsx("relative mt-4 flex grow flex-col p-4")}>
        <div className="table-wrapper min-w-full grow overflow-x-auto">
          <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
            {t("nav.settings.site_status.allowed_ip_address")}
          </h5>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
            <Input
              placeholder="xxx.xxx.xxx.xxx"
              component={Cleave}
              options={{
                delimiters: [".", ".", "."],
                blocks: [3, 3, 3, 3],
                uppercase: true,
              }}
              label={t("nav.company.company_name")}
              {...register("company_id", formOption.company_id)}
              error={errors?.company_id && errors.company_id.message}
              defaultValue={""}
            />
            <Controller
              defaultValue={0}
              render={({ field }) => (
                <Listbox
                  data={companies}
                  value={
                    companies.find((com) => com.id === field.value) || null
                  }
                  onChange={(val) => field.onChange(val.id)}
                  name={field.name}
                  label={t("nav.company.company")}
                  placeholder="Select Company"
                  displayField="name"
                  error={errors?.company_id?.message}
                />
              )}
              control={control}
              name="company_id"
            />
            <div className="mt-4 space-x-3 text-end">
              <Button className="min-w-[7.5rem]" color="primary" type="submit">
                {loading && spinner}
                <span>{t("nav.company.save")}</span>
              </Button>
            </div>
          </form>
        </div>
      </Card>

      <Card className={clsx("relative mt-4 flex grow flex-col p-4")}>
        <div className="table-wrapper min-w-full grow overflow-x-auto">
          <h5 className="dark:text-dark-50 text-lg font-medium text-gray-800">
            {t("nav.settings.site_status.upload_database_backup")}
          </h5>

          <div className="max-w-full grid grid-cols-[60%_30%] items-end gap-1">
            <Upload
              name="avatar"
              onChange={(files) => setDBFile(files[0])}
              accept=".sql"
            >
              {({ ...props }) => (
                <>
                  <Input
                    component="button"
                    prefix={<PaperClipIcon className="size-5" />}
                    suffix={
                      dbFile !== null && (
                        <Button
                          variant="flat"
                          className="pointer-events-auto size-5 shrink-0 rounded-full p-0"
                          onClick={() => {
                            //uploadRef.current.value = "";
                            setDBFile(null);
                          }}
                        >
                          <XMarkIcon className="size-4" />
                        </Button>
                      )
                    }
                    title={dbFile?.name || ""}
                    className="cursor-pointer truncate text-start"
                    {...props}
                  >
                    {dbFile ? dbFile.name : t("nav.settings.site_status.choose_file")}
                  </Input>
                </>
              )}
            </Upload>
            <Button
                onClick={handleDBUpload}
                color="primary"
                className="max-w-[7.5rem]"
            >
                <TbUpload className="size-4" />
                <span>{t("nav.settings.site_status.upload")}</span>
            </Button>

            <div className="mt-2">
                <Switch
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                    label={t('nav.settings.site_status.disable_ip_restriction')}
                    />
            </div>
          </div>
        </div>
      </Card>

      <ErrorModalOnly
        show={showError}
        description={errorMessage}
        onClose={() => setShowError(false)}
      />
    </div>
  );
}
