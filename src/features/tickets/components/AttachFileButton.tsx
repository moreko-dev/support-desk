import { useRef } from "react";
import toast from "react-hot-toast";
import { GrAttachment } from "react-icons/gr";
import { WarningButton } from "../../../components/ui/Buttons";
import { validateFile } from "../../../utils/Utils";

function AttachFileButton({ onChange }: { onChange: (file: File) => void }) {
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const handleUploadButton = () => {
    uploadInputRef.current?.click();
  };

  const handleUploadInputChange: React.ChangeEventHandler<
    HTMLInputElement
  > = async (event) => {
    const files = event.currentTarget.files;
    if (!files || files?.length === 0) {
      toast.error("فایلی انتخاب نشده است!");
      return;
    }
    const selectedFile = files[0];
    const fileValidation = validateFile(selectedFile);
    if (!fileValidation.valid) {
      toast.error(fileValidation.message);
      return;
    }
    onChange(selectedFile);
  };

  return (
    <WarningButton
      type="button"
      className="text-base! rounded-full"
      onClick={handleUploadButton}
    >
      <GrAttachment />

      <input
        type="file"
        hidden
        ref={uploadInputRef}
        onChange={handleUploadInputChange}
        accept=".jpg,.jpeg,.png,.webp,.gif,.pdf,.doc,.docx,.txt,.csv,.zip"
      />
    </WarningButton>
  );
}

export default AttachFileButton;
