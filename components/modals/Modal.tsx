import React, { ReactNode } from "react";
import { createPortal } from "react-dom";

interface ModalType {
  children?: ReactNode;
  isOpen: boolean;
  toggle: () => void;
  onClosed?: () => void;
  closButton?: boolean;
  title?: string | null;
}

export default function Modal(props: ModalType) {
  if (!props.isOpen) return null;
  return createPortal(
    <div
      className={`z-50 fixed flex justify-center items-center bg-opacity-60 bg-gray-900 top-0 left-0 w-full h-full outline-none overflow-x-hidden overflow-y-auto`}
      aria-modal="true"
      role="dialog"
    >
      <div className="relative w-auto pointer-events-none">
        <div className="border-none shadow-lg relative flex flex-col w-full pointer-events-auto bg-slate-800 bg-clip-padding rounded-md outline-none text-current">
          {props.title && (
            <p className="text-2xl font-bold p-4 py-2 border-b-orange-500 border-b-2">
              {props.title}
            </p>
          )}
          <div className="modal-body relative p-4 w-96">{props.children}</div>
          {props.closButton && (
            <div className="modal-footer flex flex-shrink-0 flex-wrap items-center justify-end p-4 border-t border-orange-400 rounded-b-md">
              <button data-bs-dismiss="modal" onClick={props.toggle}>
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.getElementById("modals")!,
  );
}
