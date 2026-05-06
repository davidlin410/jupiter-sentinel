// Import Dependencies
import { type ColumnDef } from "@tanstack/react-table";

// Local Imports
import { CopyableCell } from "@/components/shared/table/CopyableCell";
import { NameCell, RoleCell, StatusCell } from "./rows";
import { RowActions } from "./RowActions";
import { HighlightableCell } from "@/components/shared/table/HighlightableCell";
import { type User } from "./data";
import { useTranslation } from "react-i18next";

// ----------------------------------------------------------------------

export const useUserColumns = (): ColumnDef<User>[] => {
  const { t } = useTranslation();
    return [
    // {
    //   id: "status",
    //   accessorKey: "status",
    //   header: "Stat",
    //   label: "Status",
    //   cell: StatusCell,
    // },
    {
      id: "no",
      header: "#",
      cell: ({ row }) => row.index + 1, // auto numbering starts at 1
    },
    {
      id: "name",
      accessorKey: "name",
      header: t('nav.common.name'),
      label: t('nav.common.name'),
      cell: NameCell,
    },
    {
      id: "email",
      accessorKey: "email",
      header: t('nav.user.email'),
      label: t('nav.user.email'),
      cell: (props: any) => <CopyableCell {...props} highlight />,
    },
    {
      id: "role",
      accessorKey: "role",
      header: t('nav.user.role'),
      label: t('nav.user.role'),
      cell: RoleCell,
      filterFn: "equalsString",
    },
    // {
    //   id: "company",
    //   accessorKey: "company",
    //   header: t('nav.company.company'),
    //   label: t('nav.company.company'),
    //   cell: HighlightableCell,
    // },
    {
      id: "phone",
      accessorKey: "phone",
      header: t('nav.user.phone'),
      label: t('nav.user.phone'),
      cell: (props: any) => <CopyableCell {...props} highlight />,
    },
    {
      id: "ip_address",
      accessorKey: "ip_address",
      header: t('nav.user.ip_address'),
      label: t('nav.user.ip_address'),
      cell: HighlightableCell,
    },
    {
      id: "actions",
      label: t('nav.common.row_actions'), 
      header: t('nav.common.actions'),
      cell: RowActions,
    },
  ];

}