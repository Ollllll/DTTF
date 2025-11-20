import AppGrid from "../components/AppGrid";
import Card from "../components/Card";
import Container from "../components/layout/container";
import { useSession, getSession } from "next-auth/react";
import Home from "../components/page/home";
import { toast } from "react-toastify";

export default function Index() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  if (status === "unauthenticated") {
    return <Home />;
  }

  return (
    <Container>
      <Card className="mt-8 mb-4 flex flex-col items-start">
        <h1 className="text-3xl font-bold text-orange-500">
          Welcome to DigitalTwinApp!
        </h1>

        <p className="pt-2">
          From here on, you have two options to get started with the
          DigitalTwinApp. <br></br> You can either customize your dashboard or
          you can directly start adding new devices to your account.
        </p>
      </Card>

      <AppGrid></AppGrid>
    </Container>
  );
}
