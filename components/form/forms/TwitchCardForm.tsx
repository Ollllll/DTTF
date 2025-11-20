import { useFormik } from "formik";
import InputContainer from "../InputContainer";
import FormWrapper from "./FormWrapper";

type InitialValues = {
  name: string;
  streamer: string;
};

type Props = {
  onSubmit: (values: any) => void;
  onCancel: () => void;
  initialValues?: InitialValues;
};

export default function TwitchCardForm({
  onSubmit,
  onCancel,
  initialValues = {
    name: "",
    streamer: "",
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
        <label htmlFor="streamer">Twitch Channel Name (username)</label>
        <input
          type="text"
          name="streamer"
          onChange={formik.handleChange}
          value={formik.values.streamer}
          required
        ></input>
      </InputContainer>
    </FormWrapper>
  );
}
