import { useFormik } from "formik";
import { useState } from "react";
import InputContainer from "../InputContainer";
import MediaSelect from "../selects/MediaSelect";
import NodeSelect from "../selects/NodeSelect";
import PLCSelect from "../selects/PLCSelect";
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

export default function UrlModelCardForm({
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
        <label htmlFor="name">Card Titlte</label>
        <input
          type="text"
          name="name"
          onChange={formik.handleChange}
          value={formik.values.name}
          required
        ></input>
      </InputContainer>
      <MediaSelect
        onChange={formik.handleChange}
        value={formik.values.url}
        type="MODEL"
      />
      <InputContainer>
        <label htmlFor="alt">Model Description (alternative text)</label>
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
