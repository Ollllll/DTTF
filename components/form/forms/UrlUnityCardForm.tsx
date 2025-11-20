import { useFormik } from "formik";
import { useState } from "react";
import InputContainer from "../InputContainer";
import MediaSelect from "../selects/MediaSelect";
import NodeSelect from "../selects/NodeSelect";
import PLCSelect from "../selects/PLCSelect";
import FormWrapper from "./FormWrapper";

type InitialValues = {
  name: string;
  loaderUrl: string;
  dataUrl: string;
  frameworkUrl: string;
  buildUrl: string;
};

type Props = {
  onSubmit: (values: any) => void;
  onCancel: () => void;
  initialValues?: InitialValues;
};

export default function UrlUnityCardForm({
  onSubmit,
  onCancel,
  initialValues = {
    name: "",
    loaderUrl: "",
    dataUrl: "",
    frameworkUrl: "",
    buildUrl: "",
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
        title="Unity Loader"
        name="loaderUrl"
        onChange={formik.handleChange}
        value={formik.values.loaderUrl}
        type="UNITY_LOADER"
      />
      <MediaSelect
        title="Unity Build"
        name="buildUrl"
        onChange={formik.handleChange}
        value={formik.values.buildUrl}
        type="UNITY_BUILD"
      />
      <MediaSelect
        title="Unity Data"
        name="dataUrl"
        onChange={formik.handleChange}
        value={formik.values.dataUrl}
        type="UNITY_DATA"
      />
      <MediaSelect
        title="Unity Framework"
        name="frameworkUrl"
        onChange={formik.handleChange}
        value={formik.values.frameworkUrl}
        type="UNITY_FRAMEWORK"
      />
    </FormWrapper>
  );
}
