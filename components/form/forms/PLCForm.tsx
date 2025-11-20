import { useFormik } from "formik";
import { useState } from "react";
import PLCSelect from "../selects/PLCSelect";
import FormWrapper from "./FormWrapper";

type InitialValues = {
  plc: string;
};

type Props = {
  onSubmit: (values: any) => void;
  onCancel: () => void;
  initialValues?: InitialValues;
};

export default function PLCForm({
  onSubmit,
  onCancel,
  initialValues = {
    plc: "",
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
    </FormWrapper>
  );
}
