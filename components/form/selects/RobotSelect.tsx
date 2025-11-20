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

export default function RobotSelect({
  onChange,
  value,
  name = "robot",
  title = "Select Robot",
}: Props) {
  const { data, error } = useSWR(
    "/api/external/digitaltwinservice/Database/GetRobots",
    getFetcher,
  );

  if (error)
    return (
      <ErrorMessage title="failed to load robots, this may be due to digitaltwinservice being unvavailable" />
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
        <option value="" label="Select a Robot" disabled />
        {data.map((robot: string) => (
          <option
            key={robot}
            value={robot}
            className="bg-slate-950 hover:text-white"
          >
            {robot}
          </option>
        ))}
      </select>
    </InputContainer>
  );
}
