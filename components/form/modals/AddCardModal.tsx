import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import useModal from "../../../lib/hooks/useModal";
import BxPlus from "../../icons/BxPlus";
import Modal from "../../modals/Modal";
import AddBlocklyCardModal from "./card/AddBlocklyCardModal";
import AddButtonCardModal from "./card/AddButtonCardModal";
import AddGraphCardModal from "./card/AddGraphCardModal";
import AddRobotCardModal from "./card/AddRobotCardModal";
import AddTwitchCardModal from "./card/AddTwitchCardModal";
import AddUrlImageCardModal from "./card/AddUrlImageCardModal";
import AddUrlModelCardModal from "./card/AddUrlModelCardModal";
import AddUrlUnityCardModal from "./card/AddUrlUnityCardModal";
type Props = {
  dashboardId: string;
  onMutate: () => void;
};

const formTypes = [
  "robot",
  "blockly",
  "button",
  "twitch",
  "urlimage",
  "urlmodel",
  "graph",
  "urlunity",
];
const formNames = [
  "Robot",
  "Blockly",
  "Buttons",
  "Twitch Stream",
  "Image from URL",
  "Model from URL",
  "Graph Card",
  "Unity WebGL",
];

export default function AddCardModal({ dashboardId, onMutate }: Props) {
  const { isOpen, toggle } = useModal();
  const [currentForm, setCurrentForm] = useState(formTypes[0]);

  function renderForm() {
    switch (currentForm) {
      case "robot":
        return (
          <AddRobotCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
      // show blockly option in drop down menu (has to be listed in formTypes/Names above)
      case "blockly":
        return (
          <AddBlocklyCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
      case "button":
        return (
          <AddButtonCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
      case "twitch":
        return (
          <AddTwitchCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
      case "urlimage":
        return (
          <AddUrlImageCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
      case "urlmodel":
        return (
          <AddUrlModelCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
      case "graph":
        return (
          <AddGraphCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
      case "urlunity":
        return (
          <AddUrlUnityCardModal
            dashboardId={dashboardId}
            onMutate={onMutate}
            toggle={toggle}
          />
        );
    }
  }

  return (
    <>
      <Button onClick={toggle}>
        <Plus />
        Add Card
      </Button>
      <Modal
        isOpen={isOpen}
        toggle={toggle}
        closButton={false}
        title="Add Card"
      >
        <select
          onChange={(e) => setCurrentForm(e.target.value)}
          className="mb-4"
        >
          {formTypes.map((type, i) => (
            <option key={type} value={type}>
              {formNames[i]}
            </option>
          ))}
        </select>
        {renderForm()}
      </Modal>
    </>
  );
}
