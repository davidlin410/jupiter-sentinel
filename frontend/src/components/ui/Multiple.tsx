import { PlusIcon } from "@heroicons/react/24/outline";
import { Button, Upload } from "@/components/ui";
import { FileItemSquare } from "@/components/shared/form/FileItemSquare";
import { resizeIfNeeded } from "@/utils/convertImage";

type MultipleProps = {
  files: File[];
  onChange: (files: File[]) => void;
};

const Multiple = ({ files, onChange }: MultipleProps) => {
  const handleRemove = (index: number) => {
    const updated = [...files];
    updated.splice(index, 1);
    onChange(updated);
  };

  const handleAppend = async (incoming: File[] | FileList) => {
    // Always normalize to array
    const newFiles = Array.from(incoming);

    // Resize only if files exceed limits
    const processedFiles = await Promise.all(
      newFiles.map((file) => resizeIfNeeded(file, 1, 1920)) // 1MB max, 1920px max
    );

    onChange([...files, ...processedFiles]);
  };

  return (
    <div className="flex flex-wrap gap-3">
      {files.map((file, index) => (
        <FileItemSquare
          key={index}
          handleRemove={() => handleRemove(index)}
          file={file}
        />
      ))}

      <Upload onChange={handleAppend} multiple={true}>
        {({ ...props }) => (
          <Button
            {...props}
            unstyled
            className="size-16 shrink-0 rounded-lg border-2 border-dashed border-gray-300 text-gray-400 hover:text-primary-600 dark:border-dark-450 dark:text-dark-450 dark:hover:text-primary-500"
          >
            <PlusIcon className="size-6 stroke-2" />
          </Button>
        )}
      </Upload>
    </div>
  );
};

export { Multiple };
