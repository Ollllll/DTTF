import { useFormik } from "formik";
import InputContainer from "../InputContainer";
import FormWrapper from "./FormWrapper";

type InitialValues = {
  name: string;
  url: string;
  alt: string;
};

type Props = {
  onSubmit: (values: any) => void;
  onCancel: () => void;
  initialValues?: InitialValues;
};

export default function ImageCardForm({
  onSubmit,
  onCancel,
  initialValues = {
    name: "",
    url: "",
    alt: "",
  },
}: Props) {
  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: onSubmit,
  });

  return (
    <FormWrapper formik={formik} onCancel={onCancel}>
      <InputContainer>
        <label htmlFor="name">Card Title</label>
        <input
          type="text"
          name="name"
          onChange={formik.handleChange}
          value={formik.values.name}
          required
        ></input>
      </InputContainer>
      <InputContainer>
        <label htmlFor="url">Image URL</label>
        <input
          type="text"
          name="url"
          onChange={formik.handleChange}
          value={formik.values.url}
          required
        ></input>
      </InputContainer>
      <InputContainer>
        <label htmlFor="alt">Image Description (alternative text)</label>
        <input
          type="text"
          name="alt"
          onChange={formik.handleChange}
          value={formik.values.alt}
          required
        ></input>
      </InputContainer>
    </FormWrapper>
  );
}
