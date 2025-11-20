import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import * as Blockly from "blockly";
import { javascriptGenerator } from "blockly/javascript";
import { useFormik } from "formik";
import { MutableRefObject, useState } from "react";
import { toast } from "react-toastify";
import useSWR from "swr";
import { getFetcher } from "../../../lib/fetcher";
import useModal from "../../../lib/hooks/useModal";
import {
  TBlocklyCard,
  TBlocklyCardButtonPLCCommand,
  TBlocklyCardButtonRobotCommand,
} from "../../../lib/types/DashboardCard";
import BlocklyCard from "../../dashboard/cards/BlocklyCard";
import Modal from "../../modals/Modal";
import PLCForm from "../forms/PLCForm";
import RobotForm from "../forms/RobotForm";
import PLCSelect from "../selects/PLCSelect";
import RobotSelect from "../selects/RobotSelect";

type Props = {
  dashboardId: string;
  cardId: string;
  card: TBlocklyCard;
  onMutate: () => void;
  toggle: () => void;
  workspaceRef: MutableRefObject<Blockly.WorkspaceSvg | null>;
};

export default function SelectRobotModal({
  dashboardId,
  cardId,
  card,
  onMutate,
  toggle,
  workspaceRef,
}: Props) {
  const [currentRobot, setCurrentRobot] = useState("");

  const formik = useFormik({
    initialValues: { robot: "" },
    onSubmit: handleSubmit,
  });

  function handleChange(e: any) {
    setCurrentRobot(e.target.value);
    formik.handleChange(e);
  }
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  function addBlocklyCategory(categoryName: string, nodeList: string[]) {
    if (workspaceRef.current) {
      nodeList.forEach((node) => {
        if (!Blockly.Blocks[node]) {
          Blockly.Blocks[node] = {
            init: function () {
              this.jsonInit({
                message0: `Robot: ${node}`,
                output: null,
                colour: 230,
                tooltip: `This block represents the robot '${node}'`,
                helpUrl: "",
              });
            },
          };
        }

        javascriptGenerator.forBlock[node] = function (
          block: any,
          generator: any,
        ) {
          return [`get_node('${node}')`, generator.ORDER_ATOMIC];
        };
      });

      card.toolbox.contents.push({
        kind: "category",
        name: categoryName,
        categorystyle: "node_category",
        contents: nodeList.map((node) => ({
          kind: "block",
          type: node,
        })),
      });

      workspaceRef.current.updateToolbox(card.toolbox);
      toast.success(`Added category '${categoryName}' to the toolbox.`);
    } else {
      toast.error("Workspace not initialized.");
    }
  }
  function handleSubmit(values: any) {
    setLoading(true);
    fetch(
      `/api/external/digitaltwinservice/Database/GetInformationOfRobot?name=${encodeURIComponent(
        values.robot,
      )}`,
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        const robots = [values.robot];
        addBlocklyCategory(`${data[1]}: ${values.robot}`, robots);

        let card_instantiated = Object.assign(
          new TBlocklyCard([], []),
          JSON.parse(JSON.stringify(card)),
        );

        card_instantiated.addRobot(
          new TBlocklyCardButtonRobotCommand(values.label, robots),
        );

        fetch(`/api/dashboards/${dashboardId}/cards/${cardId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: card_instantiated,
          }),
        })
          .then(() => {
            toggle();
            onMutate();
            toast("Added Robot to Card", {
              type: "success",
            });
            // window.location.reload();
            setIsOpen(false);
          })
          .catch(() => {
            toast("Error adding Robot to Card", {
              type: "error",
            });
          })
          .finally(() => setLoading(false));
      })
      .catch(() => {
        toast.error("Failed to fetch Robot names.");
      });
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Add Robot</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Robot</DialogTitle>
          </DialogHeader>
          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <RobotSelect
              name="robot"
              value={formik.values.robot}
              onChange={handleChange}
            />
            <div className="flex justify-end space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Adding..." : "Add"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
