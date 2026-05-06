// Import Dependencies
import { Fragment } from "react";
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import {
  EllipsisVerticalIcon,
} from "@heroicons/react/20/solid";
import {
  ChatBubbleBottomCenterTextIcon,
  EyeIcon,
  HeartIcon,
  ShareIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";

// Local Imports
import { Highlight } from "@/components/shared/Highlight";
import { Avatar, Button, Card, Input } from "@/components/ui";
import { useHover } from "@/hooks";
import { FaShoppingBag } from "react-icons/fa"; // Import the FaShoppingBag icon
import { Store } from "../../stores/data";
import { useNavigate } from "react-router";
// ----------------------------------------------------------------------

export function PostCard({
  id,
  name,
  created_at,
  updated_at,
  company,
  description,
  query,
}: Store & { query: string }) {

  const navigate = useNavigate();

  function formatTimeAgo(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();

    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) {
      const remainingMinutes = minutes % 60;
      return remainingMinutes > 0
        ? `${hours}h ${remainingMinutes}m ago`
        : `${hours}h ago`;
    }
    if (days < 7) return `${days}d ago`;

    // fallback: show formatted date
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const handleGotoCamera = (e: React.MouseEvent) => {
    e.stopPropagation(); // ✅ prevents inner buttons from interfering
    console.log("Navigating to:", `/stores/${id}/camera`);
    navigate(`/stores/${id}/camera`); 
  }

  return (
    <Card data-post-id={id} className="flex grow flex-col p-4" onClick={handleGotoCamera}>
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 items-center space-x-3">
          <AvatarHoverCard />
          <div className="min-w-0">
            <p className="truncate text-gray-800 dark:text-dark-100">
              <Highlight query={query}>{company.name}</Highlight>
            </p>
            <p className="mt-0.5 text-xs text-gray-400 dark:text-dark-300">
              {formatTimeAgo(created_at)}
            </p>
          </div>
        </div>
        <ActionMenu />
      </div>
      
      <div className="mt-4 grow">
        <a
          href="##"
          className="text-base font-medium text-gray-700 hover:text-primary-600 focus:text-primary-600 dark:text-dark-100 dark:hover:text-primary-400 dark:focus:text-primary-400"
        >
          <Highlight query={query}>{name}</Highlight>
        </a>
        <p className="mt-2 line-clamp-3">{description}</p>
      </div>
      
      <div className="mt-1.5 flex items-center justify-between">
        <div className="flex ltr:-ml-1.5 rtl:-mr-1.5">
          <Button
            data-tooltip
            data-tooltip-content="Like"
            isIcon
            variant="flat"
            className="size-9 rounded-full hover:text-secondary dark:hover:text-secondary-light"
          >
            <HeartIcon className="size-5.5" />
          </Button>
          <Button
            data-tooltip
            data-tooltip-content="Comments"
            isIcon
            variant="flat"
            className="size-9 rounded-full hover:text-success dark:hover:text-success-light"
          >
            <ChatBubbleBottomCenterTextIcon className="size-5.5" />
          </Button>
          <Button
            data-tooltip
            data-tooltip-content="Share"
            isIcon
            variant="flat"
            className="size-9 rounded-full hover:text-info dark:hover:text-info-light"
          >
            <ShareIcon className="size-5" />
          </Button>
        </div>
        <div>
          {/* <EyeIcon className="inline size-4.5" /> <span>{viewCount || 0}</span> */}
        </div>
      </div>
    </Card>
  );
}

function AvatarHoverCard() {
  const [avatarRef, isHovered] = useHover();

  return (
    <div className="relative" ref={avatarRef}>
      {/* <Avatar
        size={10}
        src={avatar}
        name={name}
        color="auto"
        classNames={{
          root: "align-middle",
          display: "mask is-squircle rounded-none",
        }}
      /> */}
      {/* Replace the Avatar component with the FaShoppingBag icon */}
      <FaShoppingBag
        size={40} // Set the icon size as per your requirement
        className="text-gray-500 hover:text-gray-700 transition-colors duration-200" // Apply some styles (example)
      />
      {/* Optionally, you can display a tooltip or something on hover */}
      {/* {isHovered && (
        <div className="absolute top-0 left-0 bg-white p-2 rounded-md shadow-md">
          <span>{name}</span>
        </div>
      )} */}
    </div>
  );
}

function ActionMenu() {
  return (
    <Menu as="div" className="relative inline-block text-left">
      <MenuButton
        as={Button}
        variant="flat"
        isIcon
        className="size-7 rounded-full ltr:-mr-1.5 rtl:-ml-1.5"
      >
        <EllipsisVerticalIcon className="size-4.5" />
      </MenuButton>
      <Transition
        as={Fragment}
        enter="transition ease-out"
        enterFrom="opacity-0 translate-y-2"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-2"
      >
        <MenuItems className="z-100 outline-hidden focus-visible:outline-hidden absolute mt-1.5 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 dark:border-dark-500 dark:bg-dark-700 dark:shadow-none ltr:right-0 rtl:left-0">
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "outline-hidden flex h-9 w-full items-center px-3 tracking-wide transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100",
                )}
              >
                <span>Action</span>
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "outline-hidden flex h-9 w-full items-center px-3 tracking-wide transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100",
                )}
              >
                <span>Another action</span>
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "outline-hidden flex h-9 w-full items-center px-3 tracking-wide transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100",
                )}
              >
                <span>Other action</span>
              </button>
            )}
          </MenuItem>

          <hr className="mx-3 my-1.5 h-px border-gray-150 dark:border-dark-500" />

          <MenuItem>
            {({ focus }) => (
              <button
                className={clsx(
                  "outline-hidden flex h-9 w-full items-center px-3 tracking-wide transition-colors",
                  focus &&
                    "bg-gray-100 text-gray-800 dark:bg-dark-600 dark:text-dark-100",
                )}
              >
                <span>Separated action</span>
              </button>
            )}
          </MenuItem>
        </MenuItems>
      </Transition>
    </Menu>
  );
}
