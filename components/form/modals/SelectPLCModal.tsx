import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import PLCSelect from "../selects/PLCSelect";

type Props = {
  dashboardId: string;
  cardId: string;
  card: TBlocklyCard;
  onMutate: () => void;
  toggle: () => void;
  workspaceRef: MutableRefObject<Blockly.WorkspaceSvg | null>;
};

export default function SelectPLCModal({
  dashboardId,
  cardId,
  card,
  onMutate,
  toggle,
  workspaceRef,
}: Props) {
  const [currentPLC, setCurrentPLC] = useState("PLC_Kicker");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const formik = useFormik({
    initialValues: { plc: "" },
    onSubmit: formSubmit,
  });

  function handleChange(e: any) {
    setCurrentPLC(e.target.value);
    formik.handleChange(e);
  }

  function addBlocklyCategory(name: string, data: string[]) {
    if (!workspaceRef.current) return;

    data.forEach((node) => {
      if (!Blockly.Blocks[node]) {
        Blockly.Blocks[node] = {
          init: function () {
            this.jsonInit({
              message0: `Node: ${node}`,
              output: null,
              colour: 230,
              tooltip: `This block represents the node '${node}'`,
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
      name,
      categorystyle: "node_category",
      contents: data.map((node) => ({
        kind: "block",
        type: node,
      })),
    });

    workspaceRef.current.updateToolbox(card.toolbox);
    toast.success(`Added category '${name}' to the toolbox.`);
  }

  function formSubmit(values: any) {
    setLoading(true);
    fetch(
      `/api/external/digitaltwinservice/Database/GetNodeNames?plcName=${encodeURIComponent(
        values.plc,
      )}`,
    )
      .then((res) => res.json())
      .then((data) => {
        addBlocklyCategory(values.plc, data);

        console.log("HI:" + card.workspace);

        let card_instantiated = Object.assign(
          new TBlocklyCard([], []),
          JSON.parse(JSON.stringify(card)),
        );

        card_instantiated.addPLC(
          new TBlocklyCardButtonPLCCommand(values.label, data),
        );

        console.log("Add PLC then = " + card_instantiated.workspace);

        fetch(`/api/dashboards/${dashboardId}/cards/${cardId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: card_instantiated,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            toggle();
            onMutate();
            setIsOpen(false);
            toast("Added PLC to Card", {
              type: "success",
            });
          })
          .catch((e) => {
            toast("Error adding PLC to Card", {
              type: "error",
            });
          })
          .finally(() => setLoading(false));
      })
      .catch(() => {
        toast.error("Failed to fetch node names.");
      });
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Add PLC</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add PLC</DialogTitle>
          </DialogHeader>
          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <PLCSelect
              name="plc"
              value={formik.values.plc}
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
