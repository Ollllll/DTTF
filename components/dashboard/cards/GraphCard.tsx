import useModal from "../../../lib/hooks/useModal";
import { TGraphCard, TGridArea } from "../../../lib/types/DashboardCard";
import dynamic from "next/dynamic";
const ResponsiveLine = dynamic(
  () => import("@nivo/line").then((m) => m.ResponsiveLine),
  { ssr: false },
);
import EditTwitchCardModal from "../../form/modals/card/EditTwitchCardModal";
import DashboardCard from "../DashboardCard";
import useInterval from "../../../lib/hooks/useInterval";
import { useState } from "react";
import UpdateGraphModal from "../../form/modals/UpdateGraphModal";
import { useEffect } from "react";
import { useRef } from "react";
import Button from "../../form/Button";

type Props = {
  title: string;
  card: TGraphCard;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

export default function GraphCard({
  card,
  dashboardId,
  id,
  title,
  gridArea,
  onMutate,
  editMode,
}: Props) {
  type GraphData = {
    id: string;
    data: { x: string; y: number }[];
  };

  const [data, setData] = useState<GraphData[]>(
    card.nodeNames.map((nodeName) => ({
      id: nodeName,
      data: [],
    })),
  );

  const dataRef = useRef(data);
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  useInterval(() => {
    card.nodeNames.forEach((nodeName) => {
      fetch(
        `/api/external/digitaltwinservice/Database/GetValue?NodeName=${encodeURIComponent(
          nodeName,
        )}&useHistoricalData=true`,
      )
        .then((res) => res.json())
        .then((dfetch) => {
          setData((prevData) =>
            prevData.map((d) => {
              if (d.id === nodeName) {
                return {
                  ...d,
                  data: [
                    ...d.data.slice(-5),
                    {
                      x: new Date().toLocaleTimeString(),
                      y: dfetch.data === "True" ? 1 : 0,
                    },
                  ],
                };
              }
              return d;
            }),
          );
        })
        .catch((err) => console.error("Fetch error:", err));
    });
  }, 2000);

  useEffect(() => {
    setData(
      card.nodeNames.map((nodeName) => ({
        id: nodeName,
        data: [],
      })),
    );
  }, [card.nodeNames]);

  let { isOpen, toggle } = useModal();

  return (
    <DashboardCard
      title={title}
      dashboardId={dashboardId}
      id={id}
      onMutate={onMutate}
      editAction={toggle}
      gridArea={gridArea}
      editMode={editMode}
    >
      <div className="h-48">
        <ResponsiveLine
          data={data}
          xScale={{ type: "point" }}
          yScale={{
            type: "linear",
            min: 0,
            max: 1,
            stacked: false,
            reverse: false,
          }}
          yFormat=" >-.2f"
          axisTop={null}
          axisRight={null}
          useMesh={true}
          pointSize={5}
          theme={{
            text: {
              fill: "#fff",
              fontSize: 12,
            },
          }}
          axisBottom={{
            legend: "time",
            legendPosition: "middle",
            legendOffset: 35,
          }}
          axisLeft={{
            legend: "data",
            legendPosition: "middle",
            legendOffset: -35,
            tickValues: [0, 1],
            tickPadding: 0,
          }}
          gridYValues={[0, 1]}
          enablePoints={false}
          margin={{ top: 10, right: 25, bottom: 45, left: 40 }}
          legends={[
            {
              anchor: "bottom-left",
              direction: "column",
              justify: false,
              translateX: 5,
              translateY: -2,
              itemsSpacing: 0,
              itemDirection: "left-to-right",
              itemWidth: 80,
              itemHeight: 20,
            },
          ]}
        />
      </div>

      <Button onClick={toggle}>Edit Graph</Button>

      <UpdateGraphModal
        onMutate={onMutate}
        dashboardId={dashboardId}
        cardId={id}
        card={card}
        isOpen={isOpen}
        toggle={toggle}
      />
    </DashboardCard>
  );
}
