import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { ConfirmModal } from "../shared/ConfirmModal";

interface ErrorModalOnlyProps {
  show: boolean;
  description: string;
  onClose: () => void;
}

export function ErrorModalOnly({ show, description, onClose }: ErrorModalOnlyProps) {
  const messages = {
    error: {
      Icon: ExclamationTriangleIcon,
      title: "Something went wrong",
      description: description,
      actionText: "Close",
    },
  };

  return (
    <ConfirmModal
      show={show}
      onClose={onClose}
      messages={messages}
      onOk={onClose}   // just closes modal
      confirmLoading={false}
      state="error"
    />
  );
}
