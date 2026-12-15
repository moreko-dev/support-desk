import { LuCopy } from "react-icons/lu";
import GhostButton from "../../components/buttons/GhostButton";

function CopiableField({
  value,
  copyCallback,
}: {
  value: string;
  copyCallback: () => void;
}) {
  return (
    <div
      className="bg-gray-300 dark:bg-gray-800 border border-gray-500 rounded flex gap-2 items-center p-1 mb-2 w-full"
      dir="ltr"
    >
      <span className="flex-1 truncate text-amber-500">{value}</span>
      <GhostButton className="text-sm!" onClick={copyCallback}>
        <LuCopy />
      </GhostButton>
    </div>
  );
}

export default CopiableField;
