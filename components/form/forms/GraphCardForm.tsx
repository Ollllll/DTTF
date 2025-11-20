import { useFormik } from "formik";
import { useState } from "react";
import BxsTrash from "../../icons/BxsTrash";
import Button from "../Button";
import NodeSelect from "../selects/NodeSelect";
import PLCSelect from "../selects/PLCSelect";
import FormWrapper from "./FormWrapper";

type InitialValues = {
  nodeNames: string[];
};

type Props = {
  onSubmit: (values: any) => void;
  onCancel: () => void;
  initialValues?: InitialValues;
};

export default function GraphCardForm({
  onSubmit,
  onCancel,
  initialValues = {
    nodeNames: [],
  },
}: Props) {
  const [nodeNames, setNodeNames] = useState(initialValues.nodeNames);

  const [currentPLC, setCurrentPLC] = useState("PLC_Kicker");

  function handleChange(e: any) {
    setCurrentPLC(e.target.value);
    formik.handleChange(e);
  }

  const formik = useFormik({
    initialValues: { node: "", plc: "" },
    onSubmit: (values) => {
      setNodeNames([...nodeNames, values.node]);
    },
  });

  return (
    <>
      <FormWrapper formik={formik} submitText="Add Node">
        <PLCSelect
          name="plc"
          value={formik.values.plc}
          onChange={handleChange}
        />
        <NodeSelect
          name="node"
          onChange={formik.handleChange}
          value={formik.values.node}
          plcName={currentPLC}
        />
      </FormWrapper>
      <div className="flex flex-col my-8 border-t-2 border-t-orange-500">
        {nodeNames.map((nodeName, index) => (
          <div
            key={nodeName}
            className="flex flex-row justify-between items-center my-2"
          >
            <span>{nodeName}</span>
            <Button
              onClick={() => {
                setNodeNames(nodeNames.filter((n, idx) => idx !== index));
              }}
            >
              <BxsTrash />
            </Button>
          </div>
        ))}
      </div>
      <Button onClick={onCancel}>Cancel</Button>
      <Button
        onClick={() =>
          onSubmit({
            nodeNames: nodeNames,
          })
        }
      >
        Submit
      </Button>
    </>
  );
}
