import toast from "react-hot-toast";
import CopiableField from "../../../components/shared/CopiableField";
import Panel from "../../../components/ui/Panel";
import type { ResponsableTicket } from "../../../types/api.types";
import { copy2Clipboard } from "../../../utils/Utils";
import TicketAdditionalInfo from "./TicketAdditionalInfo";

function TicketCustomer({ ticket }: { ticket: ResponsableTicket }) {
  const email = ticket.customer.email;
  const phone = ticket.customer.phone ?? "ثبت نشده";

  const copyEmail = async () => {
    await copy2Clipboard(email);
    toast.success("ایمیل با موفقیت کپی شد!");
  };

  const copyPhone = async () => {
    await copy2Clipboard(phone);
    toast.success("شماره تماس با موفقیت کپی شد!");
  };

  return (
    <Panel className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold border-b border-gray-200 dark:border-gray-800 pb-2 mb-2">
          اطلاعات مشتری
        </h3>
        <span className="inline-block mb-2">{ticket.customer.name}</span>
        <CopiableField value={email} copyCallback={copyEmail} />
        <CopiableField value={phone} copyCallback={copyPhone} />
      </div>
      <TicketAdditionalInfo ticket={ticket} />
    </Panel>
  );
}

export default TicketCustomer;
