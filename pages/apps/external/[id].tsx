import { useRouter } from "next/router";
import Iframe from "react-iframe";
import Container from "../../../components/layout/container";
import Heading from "../../../components/typography/Heading";
import appList from "../../../lib/applist";

type Props = {};

export default function ExternalApp({}: Props) {
  const router = useRouter();
  const { id } = router.query;

  const app = appList.find((app) => app.id === id);

  if (!app) {
    return <Container>App not found</Container>;
  }

  return (
    <Container className="pt-4">
      <Heading>{app.name}</Heading>
      <button type="button" onClick={() => router.back()}>
        Back
      </button>
      <div className="bg-orange-800 p-4 my-4">
        The app <b>{app.name}</b> is served from an external source (
        {app.link.url}
        ).
      </div>
      <Iframe url={app.link.url} width="100%" height="800px"></Iframe>
    </Container>
  );
}
