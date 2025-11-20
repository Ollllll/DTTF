import { useSession } from "next-auth/react";
import React from "react";
import useSWR from "swr";
import Card from "../../components/Card";
import Container from "../../components/layout/container";
import Toolbar from "../../components/layout/Toolbar";
import MediaTable from "../../components/tables/MediaTable";
import { getFetcher } from "../../lib/fetcher";

type Props = {};

function ApprovalPageToolbar({ onMutate }: { onMutate: () => void }) {
  const { data: session, status } = useSession();
  const [filetypes, setFiletypes] = React.useState<string>(".png, .jpg");

  return <Toolbar heading="Media Approval"></Toolbar>;
}

export default function ApprovalPage({}: Props) {
  const { data, error, mutate } = useSWR("/api/admin/media", getFetcher);

  console.log(data);

  return (
    <>
      <ApprovalPageToolbar onMutate={() => {}} />
      <Container className="mt-4">
        <Card className="mb-4">
          <MediaTable error={error} data={data} onMutate={mutate} adminMode />
        </Card>
      </Container>
    </>
  );
}
