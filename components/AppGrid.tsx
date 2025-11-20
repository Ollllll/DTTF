import React, { useEffect } from "react";
import Heading from "./typography/Heading";
import appList from "../lib/applist";
import Link from "next/link";
import ProgressBar from "./ProgressBar";
import { Field, Form, Formik, FormikProps } from "formik";
import Button from "./form/Button";
import useSWR from "swr";
import BxsTrash from "./icons/BxsTrash";
import { toast } from "react-toastify";
import Image from "next/image";

type Props = {};

const fetcher = (url: string) => fetch(url).then((r) => r.json());

// IMPORTANT TODO: find another way to render the icons
export default function AppGrid({}: Props) {
  const { data, error, mutate } = useSWR("/api/old-apps", fetcher);

  if (error) return <div>failed to load</div>;
  if (!data) return <div>loading...</div>;

  return (
    <div>
      <div className="flex justify-between">
        <Heading type="h2">Apps</Heading>
        <div className="mt-4">
          <ProgressBar progress={10 * data.length} />
          <p className="mt-1 text-gray-300">Using {data.length}/10 Apps</p>
        </div>
      </div>
      <div className="flex grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((singleApp: any) => {
          const app = appList.find((app) => app.id === singleApp.tag);
          if (!app) {
            return null;
          }
          return (
            <div
              key={app.id}
              className="bg-slate-800 p-4 rounded-lg max-w-xs flex flex-col items-start relative"
            >
              <div
                onClick={() => {
                  const requestOptions = {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                  };
                  fetch(`/api/old-apps/${singleApp.id}`, requestOptions)
                    .then((response) => response.json())
                    .then((data) => {
                      mutate();
                      toast("App deleted", {
                        type: "success",
                      });
                    })
                    .catch((e) => {
                      toast("Error deleting app", {
                        type: "error",
                      });
                    });
                }}
                className="absolute top-0 right-0 p-4 cursor-pointer"
              >
                <BxsTrash />
              </div>
              <div className="flex-0">
                <img
                  className="w-16 h-16 fill-white"
                  src={`data:image/svg+xml;base64,${app.icon}`}
                  style={{ filter: "grayscale(1) brightness(2)" }}
                  alt=""
                />
                <h3 className="text-2xl font-bold mb-1">{app.name}</h3>
              </div>
              <p className="text-gray-400 mb-2 flex-1">{app.description}</p>
              <p className="text-gray-400 mb-2 flex-1">
                Type: {app.type}{" "}
                {app.underConstruction ? (
                  <span>- Under Construction</span>
                ) : null}
              </p>
              {app.link.type === "external" && (
                <Link href={`/apps/external/${app.id}`} className="mr-2 button">
                  Start
                </Link>
              )}
              {app.link.type === "internal" && (
                <Link href={`${app.link.url}`} className="mr-2 button">
                  Start
                </Link>
              )}
            </div>
          );
        })}
        <div className="border-slate-600 hover:border-slate-400 cursor-pointer border-2 border-dotted p-4 rounded-lg">
          <div className="font-bold text-gray-400 w-max">
            <Formik
              initialValues={{ tag: appList[0].id }}
              onSubmit={(values) => {
                const requestOptions = {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(values),
                };
                fetch("/api/old-apps", requestOptions)
                  .then((response) => response.json())
                  .then((data) => {
                    mutate();
                    toast("App added", {
                      type: "success",
                    });
                  })
                  .catch((e) => {
                    toast("Error adding app", {
                      type: "error",
                    });
                  });
              }}
            >
              {(props: FormikProps<any>) => (
                <Form className="flex flex-col gap-2">
                  <p>ADD APP</p>
                  <Field as="select" name="tag">
                    {appList.map((app) => (
                      <option key={app.id} value={app.id}>
                        {app.name}
                      </option>
                    ))}
                  </Field>
                  <Button type="submit">Add App</Button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
