import { LuX } from "react-icons/lu";

interface ModalPropsType {
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  children?: React.ReactNode;
  submitButtonText?: string;
  cancelButtonText?: string;
  Actions?: React.ComponentType<{ onClose: () => void; onSubmit: () => void }>;
}

function Modal({
  title,
  onClose,
  onSubmit,
  children,
  submitButtonText,
  cancelButtonText,
  Actions,
}: ModalPropsType) {
  return (
    <div
      className="fixed inset-0 z-999 bg-black/50 backdrop-blur-xs flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="max-w-100 w-full bg-gray-50 dark:bg-gray-950 rounded overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-2 flex items-center justify-between border-b border-gray-100 dark:border-gray-900">
          <h3>{title}</h3>
          <button
            className="bg-transparent! border-none! hover:bg-gray-300! hover:dark:bg-gray-800! outline-none cursor-pointer text-lg p-2 rounded dark:bg-gray-800 border border-gray-300 not-dark:shadow dark:border-gray-700 transition-colors duration-200 disabled:brightness-50 disabled:cursor-not-allowed"
            onClick={onClose}
          >
            <LuX />
          </button>
        </div>
        <div className="px-2 py-4">{children}</div>
        <div className="p-2 border-t border-gray-100 dark:border-gray-900 flex justify-end gap-2">
          {Actions ? (
            <Actions onClose={onClose} onSubmit={onSubmit} />
          ) : (
            <>
              <button
                className="outline-none cursor-pointer px-3 py-1 rounded border not-dark:shadow transition-colors duration-200 hover:dark:bg-gray-700 disabled:brightness-50 disabled:cursor-not-allowed text-gray-50! bg-sky-500! border-sky-600! dark:border-sky-400! hover:bg-sky-600!"
                onClick={onSubmit}
              >
                {submitButtonText ?? "Submit"}
              </button>
              <button
                className="outline-none cursor-pointer px-3 py-1 rounded bg-gray-200 dark:bg-gray-800 border border-gray-300 not-dark:shadow dark:border-gray-700 transition-colors duration-200 hover:bg-gray-300 hover:dark:bg-gray-700 disabled:brightness-50 disabled:cursor-not-allowed"
                onClick={onClose}
              >
                {cancelButtonText ?? "Cancel"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;
