import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import Container from "../components/layout/container";
import { unstable_getServerSession } from "next-auth";
import db from "./../lib/prismadb";
import Link from "next/link";
import Heading from "../components/typography/Heading";
import AddLocationModal from "../components/form/modals/AddLocationModal";
import Button from "../components/form/Button";
import { deleteFetcher } from "../lib/fetcher";
import BxsTrash from "../components/icons/BxsTrash";
import { auth, authOptions } from "./api/auth/[...nextauth]";
import { useSession } from "next-auth/react";
import Toolbar from "../components/layout/Toolbar";
import Tutorial, { TutorialStep } from "../components/Tutorial";
import Image from "next/image";

function LocationsPageToolbar({ onMutate }: { onMutate: () => void }) {
  const { data: session, status } = useSession();
  return (
    <Toolbar heading="Location Overview">
      {(session?.user as any)?.role != "DEMO" && (
        <AddLocationModal
          onMutate={() => {
            console.log("mutate");
          }}
        />
      )}
    </Toolbar>
  );
}

export default function LocationsPage({
  pageComponentProps,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  console.log(pageComponentProps);

  return (
    <>
      <LocationsPageToolbar onMutate={() => {}} />
      <Container className="mt-6">
        <Tutorial
          title="Locations"
          description="Locations group your dashboards together alongside meta data like contact information and address."
          requirements={[]}
          videoUrl=""
        >
          <TutorialStep iconUrl="" title="" />
        </Tutorial>
        <div className="grid grid-cols-2 gap-4">
          {pageComponentProps.locations.map((location) => (
            <div key={location.id}>
              <div
                className="
            bg-slate-800
            p-4
            relative
          "
                key={location.id}
                style={{
                  background: `
                linear-gradient(to bottom, rgba(30, 41, 59, 0.8)
                , rgba(30, 41, 59, 0.8)
                ),
                url(${location.locationImageUrl}) center center / cover no-repeat
                `,
                }}
              >
                <Link href={`/locations/${location.id}`} passHref={true}>
                  {location.imageUrl && (
                    <Image
                      src={location.imageUrl}
                      alt={location.name}
                      width={250}
                      height={250}
                      className="absolute top-0 right-0 h-full"
                    />
                  )}
                  <h2
                    className="
              text-2xl
              text-white
              font-bold
              mb-1
            "
                  >
                    {location.name}
                  </h2>
                  <p className="text-gray-300">
                    <b>Contact: </b>
                    {location.contactPerson}
                  </p>
                  <p className="text-gray-300">
                    <b>Address: </b>
                    {location.address}
                  </p>
                </Link>
                <div className="flex flex-row gap-4 pt-2">
                  <AddLocationModal
                    onMutate={() => {}}
                    editInput={location}
                    editMode={true}
                    locationId={location.id}
                  />
                  <Button
                    onClick={() => {
                      deleteFetcher(`/api/locations/${location.id}`).then(
                        (res) => {
                          console.log(res);
                        },
                      );
                    }}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600"
                  >
                    Delete Location
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const session: any = await auth(ctx.req, ctx.res);

  let searchCriteria =
    session?.user?.role == "DEMO"
      ? {
          isDemo: true,
        }
      : {};

  let locations = await db.location.findMany({
    where: searchCriteria,
    select: {
      id: true,
      name: true,
      contactPerson: true,
      imageUrl: true,
      locationImageUrl: true,
      address: true,
      dashboards: true,
    },
  });
  return {
    props: {
      pageComponentProps: {
        locations,
      },
    },
  };
}
