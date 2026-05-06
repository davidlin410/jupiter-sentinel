// Import Dependencies
// import Chart from "react-apexcharts";
// import { ApexOptions } from "apexcharts";
// import { useThemeContext } from "@/app/contexts/theme/context";
import { Page } from "@/components/shared/Page";
//import { Controller, useForm } from "react-hook-form";
import { Card } from "@/components/ui";
import { useTranslation } from "react-i18next";
//import { DatePicker } from "@/components/shared/form/Datepicker";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { useEffect, useState } from "react";
import axios from "axios";
import { HomeIcon } from "@heroicons/react/24/outline";
import i18n from "@/i18n/config";
import { io, Socket } from 'socket.io-client';
import { PostCard } from "./PostCard";
import { useFuse } from "@/hooks";
//import { Post, posts } from "./data";
import { Store } from "../../stores/data";
import { Toolbar } from "./Toolbar";
import { Company } from "../../companies/data";

dayjs.extend(utc);
dayjs.extend(timezone);


// Config
const WS_NAMESPACE = '/ws/cameras';
const API_URL = (import.meta.env.VITE_API_BASE_URL) || 'http://localhost:5000';

type WsMsg = {
  type: string;
  customer_id: string;
  visits_count?: number;
  similarity?: number;
  matched?: boolean;
};

export default function CameraPOS() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const [stores, setStores] = useState<Store[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [searchCompany, setSearchCompany] = useState<Company | null>(null);


  const fetchStores = async (extraFilters: Record<string, any> = {}) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      console.log('extraFilters: ', extraFilters);
      const params = {
        ...extraFilters,
      };
      const response: any = await axios.get(`${API_URL}/store/search`, {
        params,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "Accept-Language": i18n.language,
        },
        withCredentials: true, // if backend uses cookies
      });

      if (response.status > 201) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log('response.data ==> ', response.data);
      const category_data: Store[] = await response.data;
      setStores(category_data);
    } catch (err: any) {
      setStores([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCompanies = async () => {
    //setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response: any = await axios.post(
        `${API_URL}/company/search`,
        { name: "" },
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
      const company_data: Company[] = await response.data;

      setCompanies(company_data);
    } catch (err: any) {
      setCompanies([]);
    } finally {
      //setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
    fetchCompanies();
  }, []);

  return (
    <Page title={t('nav.title.dashboard')}>
      <div className="transition-content px-(--margin-x) w-full pb-8">
        <Toolbar  value={searchCompany} companies={companies} onChange={setSearchCompany} onSearchStores={fetchStores}/>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {stores.map((store, refIndex) => (
              <PostCard
                key={refIndex}
                id={store.id}
                name={store.name}
                company={store.company}
                description={store.description}
                created_at={store.created_at}
                updated_at={store.updated_at}
                query={''}
              />
            ))}
        </div>
      </div>
    </Page>
  );
}
