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
};

export default function PLCSelect({
  onChange,
  value,
  name = "plc",
  title = "Select PLC",
}: Props) {
  const { data, error } = useSWR(
    "/api/external/digitaltwinservice/Database/GetPlcs",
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

  // render data
  return (
    <InputContainer>
      <label htmlFor={name}>{title}</label>
      <select title={title} onChange={onChange} name={name} value={value}>
        <option value="" label="Select a PLC" disabled />
        {data.map((plc: string) => (
          <option key={plc} value={plc}>
            {plc}
          </option>
        ))}
      </select>
    </InputContainer>
  );
}
