// Import Dependencies

import { XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { Fragment } from "react";

// Local Imports
import { Highlight } from "@/components/shared/Highlight";
import { Avatar, Button, Card } from "@/components/ui";
import { type PostAudit } from "./data"; 

// ----------------------------------------------------------------------

export function PostCard({ uid, start_time, end_time }: PostAudit) {
   const handleClose = async () => {
      
   }

  return (
    <Card data-post-id={uid} className="relative flex flex-col lg:flex-row">
      {/* Close button in top-right */}
      <Button
        variant="flat"
        isIcon
        onClick={handleClose}
        className="absolute right-3 top-3 size-7 rounded-full"
      >
        <XMarkIcon className="size-5" />
      </Button>

      {/* Content */}
      <div className="flex w-full grow flex-col p-4 sm:px-5">
        <p className="mt-1 line-clamp-3 text-sm text-gray-700 dark:text-gray-300">
          From {start_time} To {end_time}
        </p>
      </div>
    </Card>
  );
}
