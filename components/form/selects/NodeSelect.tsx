import { Field } from "formik";
import { ChangeEventHandler, useEffect } from "react";
import useSWR from "swr";
import { getFetcher } from "../../../lib/fetcher";
import ErrorMessage from "../../ErrorMessage";
import LoadingBox from "../../LoadingBox";
import InputContainer from "../InputContainer";

type Props = {
  plcName: string;
  onChange: ChangeEventHandler<HTMLSelectElement>;
  value?: string;
  name?: string;
  title?: string;
};

export default function NodeSelect({
  plcName,
  onChange,
  value,
  name = "node",
  title = "Select Node",
}: Props) {
  const { data, error } = useSWR(
    `/api/external/digitaltwinservice/Database/GetNodeNames?plcName=${encodeURIComponent(
      plcName,
    )}`,
    getFetcher,
  );

  if (error)
    return (
      <ErrorMessage title="failed to load nodes, this may be due to digitaltwinservice being unvavailable" />
    );
  if (!data)
    return (
      <InputContainer>
        <label>{title}</label>
        <LoadingBox height="10" marginY="0" />
      </InputContainer>
    );

  // render data
  return (
    <InputContainer>
      <label htmlFor={name}>{title}</label>
      <select title={title} onChange={onChange} name={name} value={value}>
        <option value="" label="Select a Node" disabled />
        {data.map((node: string) => (
          <option key={node} value={node}>
            {node}
          </option>
        ))}
      </select>
    </InputContainer>
  );
}
