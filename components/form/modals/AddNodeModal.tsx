import { useFormik } from "formik";
import { toast } from "react-toastify";
import useModal from "../../../lib/hooks/useModal";
import Modal from "../../modals/Modal";
import Button from "../Button";
import InputContainer from "../InputContainer";

type Props = {
  plcName: string;
  onMutate: () => void;
};

export default function AddNodeModal({ plcName, onMutate }: Props) {
  const { isOpen, toggle } = useModal();

  const formik = useFormik({
    initialValues: {
      plcName: plcName,
      internalNodeName: "",
      displayedNodeName: "",
      isSettable: true,
    },
    onSubmit: (values) => {
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      };
      const url = `/api/external/digitaltwinservice/Database/AddNodeToPLC?plcName=${encodeURIComponent(
        values.plcName,
      )}&internalNodeName=${encodeURIComponent(
        values.internalNodeName,
      )}&displayedNodeName=${encodeURIComponent(values.displayedNodeName)}
      &isSettable=${encodeURIComponent(values.isSettable)}`;
      fetch(url, requestOptions)
        .then((response) => response.json())
        .then((data) => {
          onMutate();
          toggle();
          toast(`Added Node ${data.name}`, {
            type: "success",
          });
        })
        .catch((e) => {
          toast("Error adding Node", {
            type: "error",
          });
        });
    },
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
              onChange={formik.handleChange}
              value={formik.values.plcName}
            />
          </InputContainer>
          <InputContainer>
            <label>Internal Node Name</label>
            <input
              placeholder="eg. My awesome Node"
              type="text"
              name="internalNodeName"
              onChange={formik.handleChange}
              value={formik.values.internalNodeName}
            />
          </InputContainer>
          <InputContainer>
            <label>Display Node Name</label>
            <input
              placeholder="eg. My awesome Node"
              type="text"
              name="displayedNodeName"
              onChange={formik.handleChange}
              value={formik.values.displayedNodeName}
            />
          </InputContainer>
          <InputContainer>
            <label>Is settable</label>
            <input
              placeholder="Is settable"
              type="checkbox"
              name="isSettable"
              onChange={formik.handleChange}
              checked={formik.values.isSettable}
            />
          </InputContainer>
          <Button type="submit" demoLock>
            Submit
          </Button>
          <button onClick={toggle}>Cancel</button>
        </form>
      </Modal>
    </>
  );
}
