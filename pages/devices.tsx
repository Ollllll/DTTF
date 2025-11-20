import AddDataSourceModal from "@/components/form/modals/AddDataSourceModal";
import { useSession } from "next-auth/react";
import useSWR, { mutate } from "swr";
import Card from "../components/Card";
import Container from "../components/layout/container";
import Toolbar from "../components/layout/Toolbar";
import PLCTable from "../components/tables/PLCTable";
import { getFetcher } from "../lib/fetcher";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

function DevicePageToolbar({ onMutate }: { onMutate: () => void }) {
  const { data: session, status } = useSession();
  return (
    <Toolbar heading="Devices Overview">
      {(session?.user as any)?.role != "DEMO" && (
        <AddDataSourceModal onMutate={onMutate} />
      )}
    </Toolbar>
  );
}

export default function Datasourceintegration() {
  const { data, error, mutate } = useSWR(
    "/api/external/digitaltwinservice/Database/GetAllDevices",
    getFetcher,
  );
  console.log(data);

  return (
    <>
      <DevicePageToolbar onMutate={mutate} />
      <Container className="mt-4">
        <Card className="mb-4">
          <PLCTable error={error} data={data} onMutate={mutate} />
        </Card>
      </Container>
    </>
  );
}
