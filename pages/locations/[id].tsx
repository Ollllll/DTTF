import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import db from "./../../lib/prismadb";
import Container from "../../components/layout/container";
import Dash from "../../components/dashboard/Dash";
import Heading from "../../components/typography/Heading";
import { Dashboard } from "@prisma/client";
import AddLocationModal from "../../components/form/modals/AddLocationModal";
import { useSession } from "next-auth/react";
import Toolbar from "../../components/layout/Toolbar";
import Button from "../../components/form/Button";
import Link from "next/link";
import Card from "../../components/Card";
import { postFetcher } from "../../lib/fetcher";
import Image from "next/image";

function MatterportFrame({ src }: any) {
  console.log(src);
  return (
    <Card>
      <iframe
        style={{ width: "100%", height: "500px" }}
        src={src}
        allow="xr-spatial-tracking"
        allowFullScreen
      ></iframe>
    </Card>
  );
}

function LocationsDetailPageToolbar({
  onMutate,
  pageComponentProps,
}: {
  onMutate: () => void;
  pageComponentProps: any;
}) {
  const { data: session, status } = useSession();
  return (
    <Toolbar heading={pageComponentProps!.location!.name}>
      {(session?.user as any)?.role != "DEMO" && (
        <>
          <AddLocationModal
            onMutate={() => {}}
            editInput={pageComponentProps!.location!}
            editMode={true}
            locationId={pageComponentProps!.location!.id}
          />
          <button
            onClick={() => {
              postFetcher(
                `/api/locations/${pageComponentProps!.location!.id}/demo?set=${
                  pageComponentProps!.location!.isDemo ? "false" : "true"
                }`,
                {},
              ).then(() => {});
            }}
            className="bg-blue-500 border-0 hover:bg-blue-600"
          >
            {pageComponentProps!.location!.isDemo
              ? "Remove from Demo"
              : "Add to Demo"}
          </button>
          <Link href={`/locations`} passHref={true}>
            <Button>Back to overview</Button>
          </Link>
        </>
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
      <LocationsDetailPageToolbar
        onMutate={() => {}}
        pageComponentProps={pageComponentProps}
      />
      <Container>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "auto 1fr",
          }}
          className="my-4 gap-4"
        >
          <Card>
            <Card className="mb-2 bg-slate-700">
              {pageComponentProps!.location!.imageUrl && (
                <Image
                  className="w-48"
                  src={pageComponentProps!.location!.imageUrl}
                  alt=""
                />
              )}
            </Card>
            <Card className="mb-2 bg-slate-700">
              <b
                className="
          text-xl
          "
              >
                Contact
              </b>
              <p>{pageComponentProps!.location!.contactPerson}</p>
            </Card>
            <Card className="mb-2 bg-slate-700">
              <b
                className="
          text-xl
          "
              >
                Address
              </b>
              <p>{pageComponentProps!.location!.address}</p>
            </Card>
            <Card className="mb-2 bg-slate-700">
              <b
                className="
          text-xl
          "
              >
                DigitalTwinLevel
              </b>
              <div className="flex flex-row gap-4 pt-2">
                {[...Array(5).keys()].map((v) => (
                  <div
                    key={v}
                    className={`${pageComponentProps!.location!.digitalTwinLevel > v ? "bg-orange-600" : "bg-slate-600"} px-2 font-bold rounded-md`}
                  >
                    <p className="text-white">{v + 1}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Card>
          {pageComponentProps!.location!.matterport && (
            <MatterportFrame src={pageComponentProps!.location!.matterport} />
          )}
        </div>

        <div className="grid gap-4">
          {(pageComponentProps!.location as any).dashboards!.map(
            (dashboard: any) => {
              return (
                <div key={dashboard.dashboard.id}>
                  <Heading type="h2">
                    {dashboard.dashboard.name}
                    <small className="pl-2 text-gray-400 font-normal text-lg">
                      Interlinked Dashboard
                    </small>
                  </Heading>
                  <Dash
                    dashboard={dashboard.dashboard}
                    editMode={false}
                    onMutate={() => {}}
                  />
                </div>
              );
            },
          )}
        </div>
      </Container>
    </>
  );
}

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  let location = await db.location.findUnique({
    where: {
      id: ctx.query.id as string,
    },
    select: {
      id: true,
      name: true,
      contactPerson: true,
      address: true,
      matterport: true,
      imageUrl: true,
      digitalTwinLevel: true,
      isDemo: true,
      dashboards: {
        select: {
          dashboard: {
            select: {
              id: true,
              name: true,
              cards: true,
              users: true,
              layout: true,
            },
          },
        },
      },
    },
  });

  return {
    props: {
      pageComponentProps: {
        location,
      },
    },
  };
}
