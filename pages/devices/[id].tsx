import { useRouter } from "next/router";
import useSWR from "swr";
import Card from "../../components/Card";
import AddNodeModal from "../../components/form/modals/AddNodeModal";
import Container from "../../components/layout/container";
import Toolbar from "../../components/layout/Toolbar";
import NodeTable from "../../components/tables/NodeTable";
import Heading from "../../components/typography/Heading";
import { getFetcher } from "../../lib/fetcher";

function NodePageToolbar({
  onMutate,
  id,
}: {
  onMutate: () => void;
  id: string;
}) {
  const { data, error } = useSWR(
    `/api/external/digitaltwinservice/Database/GetInformationOfPlc?name=${encodeURIComponent(
      id,
    )}`,
    getFetcher,
  );

  if (error) return <div>failed to load</div>;
  if (!data) return <div>loading...</div>;

  return (
    <Toolbar heading={"PLC " + id}>
      <div className="flex gap-2 text-sm">
        <Card className="p-2">
          <b>URL: </b>
          {data[0]}
        </Card>
        <Card className="p-2">
          <b>Communication Type: </b>
          {data[1]}
        </Card>
        <Card className="p-2">
          <b>S/N: </b>
          {data[2]}
        </Card>
        <Card className="p-2">
          <b>CPU/N: </b>
          {data[3]}
        </Card>
      </div>
      <AddNodeModal plcName={id as string} onMutate={onMutate} />
    </Toolbar>
  );
}

export default function PlcDetail() {
  const router = useRouter();
  const { id } = router.query;
  const url = `/api/external/digitaltwinservice/Database/GetNodeNames?plcName=${encodeURIComponent(
    id as string,
  )}`;
  const { data, error, mutate } = useSWR(url, getFetcher);
  if (error) return <div>failed to load</div>;
  if (!data) return <div>loading...</div>;

  return (
    <>
      <NodePageToolbar onMutate={mutate} id={id as string} />
      <Container className="mt-4">
        <Card className="flex-auto mb-4">
          <NodeTable plcName={id} error={error} data={data} onMutate={mutate} />
        </Card>
      </Container>
    </>
  );
}
