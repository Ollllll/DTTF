import { useState } from "react";

const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  function toggle() {
    setIsOpen(!isOpen);
  }

  return {
    isOpen,
    toggle,
    setIsOpen,
  };
};

export default useModal;
