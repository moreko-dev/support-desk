import type { SetURLSearchParams } from "react-router";
import { toFA } from "../../utils/Utils";
import { PrimaryButton } from "../ui/Buttons";
import Panel from "../ui/Panel";

function Pagination({
  setSearchParams,
  currentPage,
  totalPages,
}: {
  setSearchParams: SetURLSearchParams;
  currentPage: number;
  totalPages: number;
}) {
  const numericCurrentPage = Number(currentPage);

  const handleGoPreviousPage = () => {
    if (numericCurrentPage === 1) return;
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", String(numericCurrentPage - 1));
      return params;
    });
  };

  const handleGoNextPage = () => {
    if (numericCurrentPage === totalPages) return;
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", String(numericCurrentPage + 1));
      return params;
    });
  };

  return (
    <Panel className="flex gap-2 items-center justify-center">
      <PrimaryButton
        className="text-base! py-1!"
        disabled={currentPage == 1}
        onClick={handleGoPreviousPage}
      >
        قبلی
      </PrimaryButton>
      <span>
        صفحه‌ی {toFA(numericCurrentPage)} از {toFA(totalPages)}
      </span>
      <PrimaryButton
        className="text-base! py-1!"
        disabled={currentPage == totalPages}
        onClick={handleGoNextPage}
      >
        بعدی
      </PrimaryButton>
    </Panel>
  );
}

export default Pagination;
