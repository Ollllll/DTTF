import { useState } from "react";
import { toast } from "react-toastify";
import useModal from "../../../lib/hooks/useModal";
import {
  TButtonCard,
  TButtonCardButton,
  TButtonCardButtonPLCCommand,
  TGridArea,
} from "../../../lib/types/DashboardCard";
import PLCActionButton from "../../buttons/node/PLCActionButton";
import Card from "../../Card";
import Button from "../../form/Button";
import AddButtonModal from "../../form/modals/AddButtonModal";
import UpdateButtonModal from "../../form/modals/UpdateButtonModal";
import BxsTrash from "../../icons/BxsTrash";
import Heading from "../../typography/Heading";
import DashboardCard from "../DashboardCard";

type Props = {
  title: string;
  card: TButtonCard;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

export default function ButtonCard({
  card,
  dashboardId,
  id,
  title,
  onMutate,
  gridArea,
  editMode,
}: Props) {
  const { isOpen, toggle } = useModal();
  const { isOpen: isOpenUpdate, toggle: toggleUpdate } = useModal();
  const [index, setIndex] = useState(0);

  function renderButton(button: TButtonCardButton, idx: number) {
    switch (button.type) {
      case "plc":
        return (
          <PLCActionButton
            className="w-full"
            data={button as TButtonCardButtonPLCCommand}
            onContextMenu={(e) => {
              e.preventDefault();
              setIndex(idx);
              toggleUpdate();
            }}
          />
        );
      default:
        return <button key={button.label}>{button.label}</button>;
    }
  }

  function deleteButton(index: number) {
    let card_instantiated = Object.assign(
      new TButtonCard([]),
      JSON.parse(JSON.stringify(card)),
    );
    card_instantiated.buttons.splice(index, 1);
    fetch(`/api/dashboards/${dashboardId}/cards/${id}`, {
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
        onMutate();
        toast(`Deleted Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error deleting Card", {
          type: "error",
        });
      });
  }

  return (
    <DashboardCard
      title={title}
      dashboardId={dashboardId}
      id={id}
      onMutate={onMutate}
      gridArea={gridArea}
      editMode={editMode}
    >
      <div className="flex flex-col gap-4">
        {card.buttons.map((button, idx) => (
          <div key={index} className="flex">
            {renderButton(button, idx)}
            <Button
              onClick={() => deleteButton(idx)}
              className="ml-2"
              style="delete"
            >
              <BxsTrash />
            </Button>
          </div>
        ))}
      </div>
      <Button onClick={toggle} style="add" fullWidth className="mt-4">
        Add button
      </Button>
      <AddButtonModal
        onMutate={onMutate}
        dashboardId={dashboardId}
        cardId={id}
        card={card}
        isOpen={isOpen}
        toggle={toggle}
      />
      <UpdateButtonModal
        onMutate={onMutate}
        dashboardId={dashboardId}
        cardId={id}
        card={card}
        isOpen={isOpenUpdate}
        toggle={toggleUpdate}
        index={index}
      />
    </DashboardCard>
  );
}
