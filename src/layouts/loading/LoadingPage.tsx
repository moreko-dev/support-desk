import { LuLoader } from "react-icons/lu";

function LoadingPage() {
  return (
    <div className="w-full h-dvh flex gap-2 items-center justify-center text-lg select-none">
      <LuLoader className="animate-spin" />
      <p>در حال بارگزاری...</p>
    </div>
  );
}

export default LoadingPage;
