import useSWR from "swr";
import DeleteNodeButton from "../buttons/node/DeleteNodeButton";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

type Props = {
  plcName: any;
  error: any;
  data: any;
  onMutate: () => void;
};

export default function NodeTable({ plcName, error, data, onMutate }: Props) {
  if (error) return <div>failed to load</div>;
  if (!data) return <div>loading...</div>;
  return (
    <>
      <table>
        <tr>
          <th>Node Name</th>
          <th>PLC Name</th>
          <th>Actions</th>
        </tr>
        {data.map((nodeName: any) => (
          <tr key={nodeName}>
            <td>{nodeName}</td>
            <td>{plcName}</td>
            <td>
              <DeleteNodeButton onMutate={onMutate} nodeName={nodeName} />
            </td>
          </tr>
        ))}
      </table>
    </>
  );
}
