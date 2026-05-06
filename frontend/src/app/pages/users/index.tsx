// Import Dependencies
import {
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  flexRender,
  SortingState,
} from "@tanstack/react-table";
import clsx from "clsx";
import { useEffect, useState } from "react";

// Local Imports
import { Page } from "@/components/shared/Page";
import { Box, Card, GhostSpinner } from "@/components/ui";
import { useLockScrollbar, useDidUpdate, useLocalStorage } from "@/hooks";
import { fuzzyFilter } from "@/utils/react-table/fuzzyFilter";
import { useSkipper } from "@/utils/react-table/useSkipper";
import { Toolbar } from "./Toolbar";
import { useUserColumns } from "./columns";
import { User } from "./data";
import { PaginationSection } from "@/components/shared/table/PaginationSection";
import { TableSettings } from "@/components/shared/table/TableSettings";
import { ItemViewType } from "@/components/shared/table/ItemViewTypeSelect";
import { SelectedRowsActions } from "./SelectedRowsActions";
import { ListView } from "./ListView";
import { GridView } from "./GridView";
import axios from "axios";
//import { useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n/config";
// ----------------------------------------------------------------------
const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function UsersDatatable() {
  const [users, setUsers] = useState<User[]>([]);
  //const location = useLocation();
  const { t } = useTranslation();
  const columns = useUserColumns();

  const [tableSettings, setTableSettings] = useState<TableSettings>({
    enableFullScreen: false,
    enableRowDense: false,
  });

  const [loading, setLoading] = useState(false);
  const [globalFilter, setGlobalFilter] = useState("");

  const [sorting, setSorting] = useState<SortingState>([]);

  const [viewType, setViewType] = useLocalStorage<ItemViewType>(
    "users-table-view-type",
    "list",
  );

  // const [viewType, setViewType] = useLocalStorage<ItemViewType>(
  //   "users-table-view-type",
  //   "grid",
  // );

  const [columnVisibility, setColumnVisibility] = useLocalStorage(
    "column-visibility-users",
    {},
  );

  const [columnPinning, setColumnPinning] = useLocalStorage(
    "column-pinning-users",
    {},
  );

  const [autoResetPageIndex, skipAutoResetPageIndex] = useSkipper();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response: any = await axios.post(
        `${API_URL}/user/search`,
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

      console.log('user list response : ', response.data, response.status);
      const user_data: User[] = await response.data;
      setUsers(user_data);
    } catch (err: any) {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const addUser = (newUserData: User) => {
    setUsers((prev) => [...prev, newUserData]);
  };

  const table = useReactTable({
    data: users,
    columns: columns,
    initialState: {
      pagination: {
        pageSize: 20,
      },
    },
    state: {
      globalFilter,
      sorting,
      columnVisibility,
      columnPinning,
      tableSettings,
      viewType,
    },
    meta: {
      updateData: (rowIndex, columnId, value) => {
        // Skip page index reset until after next rerender
        skipAutoResetPageIndex();
        setUsers((old) =>
          old.map((row, index) => {
            if (index === rowIndex) {
              return {
                ...old[rowIndex],
                [columnId]: value,
              };
            }
            return row;
          }),
        );
      },
      deleteRow: (row) => {
        // Skip page index reset until after next rerender
        skipAutoResetPageIndex();
        setUsers((old) =>
          old.filter((oldRow) => oldRow.id !== row.original.id),
        );
      },
      deleteRows: (rows) => {
        // Skip page index reset until after next rerender
        skipAutoResetPageIndex();
        const rowIds = rows.map((row) => row.original.id);
        setUsers((old) => old.filter((row) => !rowIds.includes(row.id)));
      },
      setTableSettings,
      setViewType,
    },
    filterFns: {
      fuzzy: fuzzyFilter,
    },
    enableSorting: tableSettings.enableSorting,
    enableColumnFilters: tableSettings.enableColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    globalFilterFn: fuzzyFilter,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),

    getPaginationRowModel: getPaginationRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onColumnPinningChange: setColumnPinning,

    autoResetPageIndex,
  });

  useDidUpdate(() => table.resetRowSelection(), [users]);

  useLockScrollbar(tableSettings.enableFullScreen);

  const rows = table.getRowModel().rows;
  console.log('rows: ', rows);

  const WrapComponent = viewType === "list" ? Card : Box;

  return (
    <Page title={t("nav.title.user")}>
      <div className="transition-content w-full pb-5">
        <div
          className={clsx(
            "flex h-full w-full flex-col",
            tableSettings.enableFullScreen &&
              "dark:bg-dark-900 fixed inset-0 z-61 bg-white pt-3",
          )}
        >
          <Toolbar table={table} addUser={addUser} />
          <div
            className={clsx(
              "transition-content flex grow flex-col pt-3",
              tableSettings.enableFullScreen
                ? "overflow-hidden"
                : "px-(--margin-x)",
            )}
          >
            {loading ? (
              <div className="flex h-64 items-center justify-center">
                <GhostSpinner variant="soft" className="size-16 border-2" />
              </div>
            ) : (
              <WrapComponent
                className={clsx(
                  "relative flex grow flex-col",
                  tableSettings.enableFullScreen && "overflow-hidden",
                )}
              >
                {viewType === "list" && (
                  <ListView table={table} flexRender={flexRender} rows={rows} />
                )}

                {viewType === "grid" && <GridView table={table} rows={rows} />}

                {table.getCoreRowModel().rows.length && (
                  <div
                    className={clsx(
                      "pb-4 sm:pt-4",
                      (viewType === "list" || tableSettings.enableFullScreen) &&
                        "px-4 sm:px-5",
                      tableSettings.enableFullScreen &&
                        "dark:bg-dark-800 bg-gray-50",
                      !(
                        table.getIsSomeRowsSelected() ||
                        table.getIsAllRowsSelected()
                      ) && "pt-4",
                      viewType === "grid" &&
                        !tableSettings.enableFullScreen &&
                        "mt-3",
                    )}
                  >
                    <PaginationSection table={table} />
                  </div>
                )}
              </WrapComponent>
            )}
            <SelectedRowsActions table={table} />
          </div>
        </div>
      </div>
    </Page>
  );
}
