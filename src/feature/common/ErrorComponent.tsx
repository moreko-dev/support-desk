import { IoReload } from "react-icons/io5";
import RegularButton from "../../components/buttons/RegularButton";

function ErrorComponent({ error }: { error: Error }) {
  return (
    <span className="select-none flex flex-col gap-2">
      <span className="text-red-500">
        خطایی در هنگام دریافت اطلاعات رخ داد!
      </span>
      <span className="block mb-2 text-center">{error.message}</span>
      <RegularButton className="text-base! flex gap-2 items-center justify-center">
        <IoReload />
        تلاش مجدد
      </RegularButton>
    </span>
  );
}

export default ErrorComponent;
