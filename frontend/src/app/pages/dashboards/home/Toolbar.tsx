// Import Dependencies
// Local Imports
import { Combobox } from "@/components/shared/form/StyledCombobox";
import { Company } from "../../companies/data";
import { useTranslation } from "react-i18next";
import {
  Button,
  Spinner,
} from "@/components/ui";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import clsx from "clsx";
import {
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
// ----------------------------------------------------------------------

export function Toolbar({ 
    value,
    companies,
    onChange,
    onSearchStores,
  }: 
  {
    value: Company | null;
    companies: Company[];
    onChange: (val: Company | null) => void;
    onSearchStores: (filters?: any) => void;
  }) {
  const [loading, setLoading] = useState(false);
  const inputStyle = "h-8 text-xs ring-primary-500/50 focus:ring-2 rounded-md";
  const { t } = useTranslation();
  const { isXs } = useBreakpointsContext();

   const handleSearch = () => {
    setLoading(true);
    const filters: any = {
      companyId: value ? value.id : undefined,     
    };
    onSearchStores(filters);
    setLoading(false);
  };

  const handleResetFilter = () => {
    onChange(null);
  };

  return (
    <div className="flex items-center justify-between py-5 lg:py-6">
       <Combobox
        data={companies}
        value={value}
        searchFields={["name"]}
        onChange={(val) => onChange(val as Company | null)}
        displayField="name"
        placeholder={t("nav.company.company")}
        className={`shrink-0 ${inputStyle}`}
      />

      <div
          className={clsx(
            "w-full items-center gap-2 ml-2",
            isXs ? "flex flex-wrap" : "flex flex-row",
          )}
        >
          {/* Buttons in a single row */}
          <Button
            onClick={handleSearch}
            disabled={loading}
            className="bg-primary hover:bg-primary/90 h-8 rounded-md px-4 text-xs whitespace-nowrap text-white"
          >
            {loading ? (
              <Spinner className="mr-1 size-4 border-2" />
            ) : (
              <MagnifyingGlassIcon className="mr-1 size-4" />
            )}
            {t('nav.dashboards.search')}
          </Button>

          <Button
            onClick={handleResetFilter}
            className="h-8 px-2.5 text-xs whitespace-nowrap"
          >
            {t("nav.common.reset_filters")}
          </Button>
        </div>
    </div>
  );
}

