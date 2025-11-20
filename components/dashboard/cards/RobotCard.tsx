import { Button } from "@/components/ui/button";
import { TGridArea } from "../../../lib/types/DashboardCard";
import DashboardCard from "../DashboardCard";
import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { getFetcher } from "../../../lib/fetcher";
import ErrorMessage from "../../ErrorMessage";
import { toast } from "react-toastify";

type Props = {
  title: string;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

export default function RobotCard({
  title,
  dashboardId,
  id,
  onMutate,
  gridArea,
  editMode,
}: Props) {
  const [selectedRobot, setSelectedRobot] = useState<string | null>(null);
  const [angles, setAngles] = useState<number[]>([]);

  const { data, error } = useSWR(
    "/api/external/digitaltwinservice/Database/GetRobots",
    getFetcher,
  );

  if (error)
    return (
      <ErrorMessage title="failed to load robots, this may be due to digitaltwinservice being unvavailable" />
    );

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRobot(event.target.value);
  };

  const mecharmReleaseAllServos = async (robotName: string) => {
    try {
      const response = await fetch(
        `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent("mecharm/releaseAll")}`,
        {
          method: "POST",
        },
      );

      if (response.ok) {
        toast.success("Robot going home!", { type: "success" });
      } else {
        toast.error("Failed to send command to the robot", { type: "error" });
      }
    } catch (error) {
      toast.error("Error sending command to the robot", { type: "error" });
    }
  };

  const mecharmFocusAllServos = async (robotName: string) => {
    try {
      const response = await fetch(
        `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent("mecharm/focusAll")}`,
        {
          method: "POST",
        },
      );

      if (response.ok) {
        toast.success("Robot going home!", { type: "success" });
      } else {
        toast.error("Failed to send command to the robot", { type: "error" });
      }
    } catch (error) {
      toast.error("Error sending command to the robot", { type: "error" });
    }
  };

  const mecharmGetPosition = async (robotName: string) => {
    try {
      const response = await fetch(
        `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent("mecharm/angles")}`,
        {
          method: "POST",
        },
      );

      if (response.ok) {
        toast.success("Robot going home!", { type: "success" });
        const angles = await response.json();
        setAngles(angles);
      } else {
        toast.error("Failed to send command to the robot", { type: "error" });
      }
    } catch (error) {
      toast.error("Error sending command to the robot", { type: "error" });
    }
  };

  return (
    <DashboardCard
      title={title}
      dashboardId={dashboardId}
      id={id}
      onMutate={onMutate}
      gridArea={gridArea}
      editMode={editMode}
    >
      <div className="flex flex-col">
        <div className="text-xl">
          {selectedRobot && <span>Selected: {selectedRobot}</span>}
          {!selectedRobot && <span>Please Select a Robot</span>}
        </div>

        <div className="flex flex-row gap-4 mt-4">
          <Button
            onClick={() => {
              if (selectedRobot) {
                mecharmReleaseAllServos(selectedRobot);
              } else {
                toast.warn("Please select a robot first.");
              }
            }}
          >
            Relax all joints
          </Button>
          <Button
            onClick={() => {
              if (selectedRobot) {
                mecharmFocusAllServos(selectedRobot);
              } else {
                toast.warn("Please select a robot first.");
              }
            }}
          >
            Focus all joints
          </Button>
          <Button
            onClick={() => {
              if (selectedRobot) {
                mecharmGetPosition(selectedRobot);
              } else {
                toast.warn("Please select a robot first.");
              }
            }}
          >
            Get position
          </Button>
        </div>
        <div className="m-10">{angles}</div>
        <div className="flex flex-col gap-4 mt-4">
          {data && (
            <select
              className="p-2 border border-gray-300 rounded"
              value={selectedRobot || ""}
              onChange={handleSelectChange}
            >
              <option value="" disabled>
                Select a robot
              </option>
              {data.map((robot: string) => (
                <option key={robot} value={robot}>
                  {robot}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    </DashboardCard>
  );
}
