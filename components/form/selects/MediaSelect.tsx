import { Field } from "formik";
import { ChangeEventHandler } from "react";
import useSWR from "swr";
import { getFetcher } from "../../../lib/fetcher";
import ErrorMessage from "../../ErrorMessage";
import LoadingBox from "../../LoadingBox";
import InputContainer from "../InputContainer";

type Props = {
  onChange: ChangeEventHandler<HTMLSelectElement>;
  value?: string;
  name?: string;
  title?: string;
  type?:
    | "IMAGE"
    | "MODEL"
    | "UNITY_DATA"
    | "UNITY_BUILD"
    | "UNITY_LOADER"
    | "UNITY_FRAMEWORK";
};

export default function MediaSelect({
  onChange,
  value,
  name = "url",
  title = "Select Media",
  type = "IMAGE",
}: Props) {
  const { data, error } = useSWR(
    `/api/userMedia?type=${type}&onlyApproved=true
  `,
    getFetcher,
  );

  if (error)
    return (
      <ErrorMessage title="failed to load plcs, this may be due to digitaltwinservice being unvavailable" />
    );
  if (!data)
    return (
      <InputContainer>
        <label>{title}</label>
        <LoadingBox height="10" marginY="0" />
      </InputContainer>
    );

  console.log(data);

  // render data
  return (
    <InputContainer>
      <label htmlFor={name}>{title}</label>
      <select title={title} onChange={onChange} name={name} value={value}>
        <option value="" label="Select a Media Item" disabled />

        {data.map((media: any) => (
          <option key={media.id} value={`/api/media/${media.key}`}>
            {media.name}
          </option>
        ))}
      </select>
    </InputContainer>
  );
}
