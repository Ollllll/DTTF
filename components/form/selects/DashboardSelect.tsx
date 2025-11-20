import { Field } from "formik";
import { ChangeEventHandler, useEffect } from "react";
import useSWR from "swr";
import { getFetcher } from "../../../lib/fetcher";
import ErrorMessage from "../../ErrorMessage";
import LoadingBox from "../../LoadingBox";
import InputContainer from "../InputContainer";

type Props = {
  onChange?: ChangeEventHandler<HTMLSelectElement>;
  value?: string;
  name?: string;
  title?: string;
  ref?: any;
};

export default function DashboardSelect({
  onChange,
  value,
  name = "node",
  title = "Select Dashboard",
  ref,
}: Props) {
  const { data, error } = useSWR(
    `/api/dashboards?editOverview=true`,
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

  console.log(data);

  // render data
  return (
    <InputContainer>
      <label htmlFor={name}>{title}</label>
      <select
        title={title}
        onChange={onChange}
        name={name}
        value={value}
        ref={ref}
      >
        <option value="" label="Select a Dashboard" disabled />
        {data.map((dashboard: any) => (
          <option key={dashboard.id} value={dashboard.id}>
            {dashboard.name} - ({dashboard.id})
          </option>
        ))}
      </select>
    </InputContainer>
  );
}
