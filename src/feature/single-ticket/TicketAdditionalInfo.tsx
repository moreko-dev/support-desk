import toast from "react-hot-toast";
import Panel from "../../components/Panel";
import type { ResponsableTicket } from "../../types/Types";
import { convertDate2Persian, copy2Clipboard } from "../../utils/Utils";
import CopiableField from "../common/CopiableField";

function TicketAdditionalInfo({ ticket }: { ticket: ResponsableTicket }) {
  const createdAt = convertDate2Persian(ticket.created_at, true);
  const updatedAt = convertDate2Persian(ticket.updated_at, true);
  const resolvedAt = convertDate2Persian(ticket.resolved_at, true);

  const copyId = async () => {
    await copy2Clipboard(ticket.id);
    toast.success("شناسه با موفقیت کپی شد!");
  };

  return (
    <Panel>
      <h3 className="text-lg font-bold border-b border-gray-200 dark:border-gray-800 pb-2 mb-4">
        اطلاعات بیشتر
      </h3>
      <div className="flex gap-2 mb-2">
        <span>تاریخ ارسال درخواست:</span>
        <span className="text-amber-500">{createdAt}</span>
      </div>
      <div className="flex gap-2 mb-2">
        <span>تاریخ آخرین ویرایش:</span>
        <span className="text-amber-500">{updatedAt}</span>
      </div>
      <div className="flex gap-2 mb-2">
        <span>حل شده در:</span>
        <span className="text-amber-500">{resolvedAt ?? "هنوز حل نشده!"}</span>
      </div>
      <div className="flex gap-2 mb-2 flex-col">
        <span>شناسه‌ی UUID درخواست:</span>
        <CopiableField value={ticket.id} copyCallback={copyId} />
      </div>
    </Panel>
  );
}

export default TicketAdditionalInfo;
