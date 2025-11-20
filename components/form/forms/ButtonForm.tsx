import { useFormik } from "formik";
import { useState } from "react";
import InputContainer from "../InputContainer";
import NodeSelect from "../selects/NodeSelect";
import PLCSelect from "../selects/PLCSelect";
import FormWrapper from "./FormWrapper";

type InitialValues = {
  plc: string;
  node: string;
  value: string;
  label: string;
};

type Props = {
  onSubmit: (values: any) => void;
  onCancel: () => void;
  initialValues?: InitialValues;
};

export default function ButtonForm({
  onSubmit,
  onCancel,
  initialValues = {
    plc: "",
    node: "",
    value: "false",
    label: "Label",
  },
}: Props) {
  const [currentPLC, setCurrentPLC] = useState("PLC_Kicker");

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: onSubmit,
  });

  function handleChange(e: any) {
    setCurrentPLC(e.target.value);
    formik.handleChange(e);
  }

  return (
    <FormWrapper formik={formik} onCancel={onCancel}>
      <PLCSelect name="plc" value={formik.values.plc} onChange={handleChange} />
      <NodeSelect
        name="node"
        onChange={formik.handleChange}
        value={formik.values.node}
        plcName={currentPLC}
      />
      <InputContainer>
        <label htmlFor="value">Button Text</label>
        <input
          type="text"
          name="label"
          onChange={formik.handleChange}
          value={formik.values.label}
          required
        ></input>
      </InputContainer>
      <InputContainer>
        <label htmlFor="value">Value</label>
        <input
          type="text"
          name="value"
          required
          onChange={formik.handleChange}
          value={formik.values.value}
        ></input>
      </InputContainer>
    </FormWrapper>
  );
}
