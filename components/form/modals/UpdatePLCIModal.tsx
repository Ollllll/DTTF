import { useFormik } from "formik";
import useModal from "../../../lib/hooks/useModal";
import Modal from "../../modals/Modal";
import Button from "../Button";
import InputContainer from "../InputContainer";

type Props = {
  plcName: string;
  oldIp: string;
  onMutate: () => void;
};

export default function UpdatePLCIModal({ plcName, onMutate, oldIp }: Props) {
  const { isOpen, toggle } = useModal();

  const formik = useFormik({
    initialValues: {
      plcName: plcName,
      oldIp: oldIp,
      newIp: "0.0.0.0",
    },
    onSubmit: (values) => {},
  });

  return (
    <>
      <button onClick={toggle}>Add Node</button>
      <Modal isOpen={isOpen} toggle={toggle} closButton={false}>
        <form onSubmit={formik.handleSubmit}>
          <InputContainer>
            <label htmlFor="ip">PLC Name</label>
            <input
              placeholder="eg. My awesome PLC"
              type="text"
              name="plcName"
              disabled={plcName ? true : false}
            />
          </InputContainer>
          <InputContainer>
            <label>Internal Node Name</label>
            <input
              placeholder="eg. My awesome Node"
              type="text"
              name="internalNodeName"
            />
          </InputContainer>
          <InputContainer>
            <label>Display Node Name</label>
            <input
              placeholder="eg. My awesome Node"
              type="text"
              name="displayedNodeName"
            />
          </InputContainer>
          <Button type="submit" demoLock>
            Add node
          </Button>
          <button onClick={toggle}>Cancel</button>
        </form>
      </Modal>
    </>
  );
}
