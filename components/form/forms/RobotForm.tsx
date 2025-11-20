import { useFormik } from "formik";
import { useState } from "react";
import FormWrapper from "./FormWrapper";
import RobotSelect from "../selects/RobotSelect";

type InitialValues = {
  robot: string;
};

type Props = {
  onSubmit: (values: any) => void;
  onCancel: () => void;
  initialValues?: InitialValues;
};

export default function RobotForm({
  onSubmit,
  onCancel,
  initialValues = {
    robot: "",
  },
}: Props) {
  const [currentRobot, setCurrentRobot] = useState("");

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: onSubmit,
  });

  function handleChange(e: any) {
    setCurrentRobot(e.target.value);
    formik.handleChange(e);
  }

  return (
    <FormWrapper formik={formik} onCancel={onCancel}>
      <RobotSelect
        name="robot"
        value={formik.values.robot}
        onChange={handleChange}
      />
    </FormWrapper>
  );
}
