import SelectRobotModal from "@/components/form/modals/SelectRobotModal";
import * as Blockly from "blockly";
import "blockly/blocks";
import { javascriptGenerator } from "blockly/javascript";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import {
  getNodeValue,
  get_node,
  setNodeToBoolean,
  waitTime,
} from "../../../lib/AdditionalBlocklyBlocks";
import useModal from "../../../lib/hooks/useModal";
import { TBlocklyCard, TGridArea } from "../../../lib/types/DashboardCard";
import "@/components/dashboard/cards/utils/robotBlockly";
import FormButton from "../../form/Button";
import { Button } from "@/components/ui/button";
import SelectPLCModal from "../../form/modals/SelectPLCModal";
import DashboardCard from "../DashboardCard";
import { Terminal } from "lucide-react";
import {
  blocklyGoHome,
  blocklyMecharmControlJoint,
  blocklyMecharmMoveToPoint,
  blocklyMecharmReset,
  blocklyMoveRelative,
  blocklyMoveTo,
} from "@/components/dashboard/cards/utils/robotBlockly";

type Props = {
  title: string;
  card: TBlocklyCard;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

export default function BlocklyCard({
  card,
  dashboardId,
  id,
  title,
  onMutate,
  gridArea,
  editMode,
}: Props) {
  const { isOpen: isPLcModalOpen, toggle: togglePLCModal } = useModal();
  const { isOpen: isRobotModalOpen, toggle: toggleRobotModal } = useModal();

  const blocklyDivRef = useRef<HTMLDivElement | null>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string>("");

  function save() {
    if (!workspaceRef.current) return;

    const xml = Blockly.Xml.workspaceToDom(workspaceRef.current);
    const xmlText = Blockly.Xml.domToText(xml);

    console.log(xmlText);

    // Aktualisiere das Card-Objekt
    const updatedCard = {
      ...card,
      workspace: xmlText, // Workspace XML speichern
    };

    Object.assign(card, updatedCard);

    console.log(updatedCard);

    fetch(`/api/dashboards/${dashboardId}/cards/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: updatedCard,
      }),
    }).then((res) => res.json());
  }

  function load() {
    if (!card.workspace || !workspaceRef.current) return;
    try {
      const xml = Blockly.utils.xml.textToDom(card.workspace);
      Blockly.Xml.domToWorkspace(xml, workspaceRef.current);
    } catch (error) {
      console.error("Failed to load workspace:", error);
    }
  }

  function importCode(event: React.ChangeEvent<HTMLInputElement>) {
    if (
      !workspaceRef.current ||
      !event.target.files ||
      event.target.files.length === 0
    )
      return;

    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e) => {
      const xmlText = e.target?.result as string;
      try {
        if (!workspaceRef.current) {
          toast.error("Workspace is not initialized.");
          return;
        }

        // Parse das XML
        const xml = Blockly.utils.xml.textToDom(xmlText);

        // Extrahiere alle Blocktypen aus dem XML
        const blockTypes = new Set<string>();
        const blockNodes = xml.getElementsByTagName("block");
        for (let i = 0; i < blockNodes.length; i++) {
          const type = blockNodes[i].getAttribute("type");
          if (type) {
            blockTypes.add(type);
          }
        }

        // Identifiziere fehlende Blocktypen
        const missingBlocks: string[] = [];
        blockTypes.forEach((type) => {
          if (!Blockly.Blocks[type]) {
            missingBlocks.push(type);
          }
        });

        // Wenn fehlende Blöcke gefunden wurden, zeige eine detaillierte Fehlermeldung an
        if (missingBlocks.length > 0) {
          toast.error(
            `Missing PLC Nodes: ${missingBlocks.join(
              ", ",
            )}. Please add the corresponding PLCs to the toolbox first!`,
          );
          return;
        }

        // Importiere den Workspace, wenn keine fehlenden Blöcke gefunden wurden
        Blockly.Xml.domToWorkspace(xml, workspaceRef.current);
        toast.success("Workspace imported successfully!");
      } catch (error) {
        console.error("Error importing workspace:", error);
        toast.error("An error occurred while importing the workspace.");
      }
    };

    reader.readAsText(file);
  }

  function exportCode() {
    if (!workspaceRef.current) return;

    const xml = Blockly.Xml.workspaceToDom(workspaceRef.current);
    const xmlText = Blockly.Xml.domToText(xml);

    const blob = new Blob([xmlText], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "blocklyWorkspace.xml";
    link.click();
    URL.revokeObjectURL(url);
  }

  const runGeneratedCode = async () => {
    try {
      // Wrap generated code in async IIFE
      const asyncCode = `(async () => { ${generatedCode} })()`;
      await eval(asyncCode);
    } catch (error) {
      console.error("Error executing generated code:", error);
      toast.error("Error executing generated code: " + error);
    }
  };

  const translateCode = () => {
    if (!workspaceRef.current) return;

    try {
      const code = javascriptGenerator.workspaceToCode(workspaceRef.current);
      setGeneratedCode(code);
    } catch (error) {
      console.error("Error running Blockly code:", error);
    }
  };

  const customTheme = Blockly.Theme.defineTheme("CustomTheme", {
    name: "CustomTheme",
    base: Blockly.Themes.Zelos,
    componentStyles: {
      workspaceBackgroundColour: "#1e293b",
      flyoutBackgroundColour: "#334155",
      toolboxBackgroundColour: "#334155",
    },
    categoryStyles: {
      node_category: {
        colour: "230",
      },
    },
  });

  const onWorkspaceChange = (e: Blockly.Events.Abstract) => {
    if (
      e.isUiEvent ||
      e.type === Blockly.Events.FINISHED_LOADING ||
      !workspaceRef.current ||
      workspaceRef.current.isDragging()
    )
      return;

    save();
    translateCode();
  };

  // Resize Observer hinzufügen
  const resizeObserver = new ResizeObserver(() => {
    if (workspaceRef.current) {
      Blockly.svgResize(workspaceRef.current);
    }
  });

  useEffect(() => {
    (window as any).waitTime = waitTime;
    (window as any).setNodeToBoolean = setNodeToBoolean;
    (window as any).getNodeValue = getNodeValue;
    (window as any).get_node = get_node;

    (window as any).blocklyMecharmReset = blocklyMecharmReset;
    (window as any).blocklyGoHome = blocklyGoHome;
    (window as any).blocklyMoveTo = blocklyMoveTo;
    (window as any).blocklyMoveRelative = blocklyMoveRelative;
    (window as any).blocklyMecharmControlJoint = blocklyMecharmControlJoint;
    (window as any).blocklyMecharmMoveToPoint = blocklyMecharmMoveToPoint;
    if (!blocklyDivRef.current) return;

    const workspace = Blockly.inject(blocklyDivRef.current, {
      toolbox: card.toolbox,
    });
    workspaceRef.current = workspace;

    card.robots.forEach((robot) => {
      robot.nodes.forEach((node) => {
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
    });
    workspaceRef.current.setTheme(customTheme);

    workspaceRef.current.addChangeListener(onWorkspaceChange);

    const mainBackground = blocklyDivRef.current.querySelector(
      ".blocklyMainBackground",
    );
    if (mainBackground) {
      (mainBackground as SVGElement).style.stroke = "none";
    }

    card.plcs.forEach((plc) => {
      plc.nodes.forEach((node) => {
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

        // Füge Generierungsfunktion für jede Node hinzu
        javascriptGenerator.forBlock[node] = function (
          block: any,
          generator: any,
        ) {
          return [`get_node('${node}')`, generator.ORDER_ATOMIC];
        };
      });
    });

    workspaceRef.current.updateToolbox(card.toolbox);

    load();

    resizeObserver.observe(blocklyDivRef.current);

    return () => {
      if (!workspaceRef.current) return;
      workspaceRef.current.removeChangeListener(onWorkspaceChange);
      workspaceRef.current.dispose();
      resizeObserver.disconnect();
    };
  }, [card.toolbox]);

  return (
    <DashboardCard
      title={title}
      dashboardId={dashboardId}
      id={id}
      onMutate={onMutate}
      gridArea={gridArea}
      editMode={editMode}
    >
      <div
        className="blockly-container"
        id="blocklyDiv"
        ref={blocklyDivRef}
        style={{
          width: "100%",
          height: "500px",
        }}
      ></div>

      <div className="my-2 flex justify-between">
        <div className="flex gap-2">
          <SelectPLCModal
            onMutate={onMutate}
            dashboardId={dashboardId}
            cardId={id}
            card={card}
            toggle={togglePLCModal}
            workspaceRef={workspaceRef}
          />

          <SelectRobotModal
            onMutate={onMutate}
            dashboardId={dashboardId}
            cardId={id}
            card={card}
            toggle={toggleRobotModal}
            workspaceRef={workspaceRef}
          />
        </div>
        <Button variant="default" onClick={runGeneratedCode}>
          <Terminal />
          Run Code
        </Button>
      </div>

      <pre
        id="generatedCode"
        style={{
          background: "hsla(120, 4.00%, 56.30%, 0.10)",
          padding: "1rem",
        }}
      >
        {generatedCode}
      </pre>

      <input
        type="file"
        accept=".xml"
        onChange={importCode}
        className="hidden"
        id={`importWorkspace-${id}`}
      />
      <Button variant="outline" asChild>
        <label htmlFor={`importWorkspace-${id}`}>Import Workspace</label>
      </Button>
      <Button variant="outline" onClick={exportCode}>
        Export Workspace
      </Button>
    </DashboardCard>
  );
}
