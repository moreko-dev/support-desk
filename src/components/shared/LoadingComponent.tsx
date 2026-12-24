import { LuLoader } from "react-icons/lu";

function LoadingComponent() {
  return (
    <span className="select-none text-gray-500 w-full flex gap-1 items-center justify-center">
      <LuLoader className="animate-spin" />
      در حال بارگزاری...
    </span>
  );
}

export default LoadingComponent;
