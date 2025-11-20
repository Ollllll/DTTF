import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import React from "react";
import useModal from "../../lib/hooks/useModal";
import { TGridArea } from "../../lib/types/DashboardCard";
import Card from "../Card";
import EditGridAreaModal from "../form/modals/EditGridAreaModal";
import BxBxsGridAlt from "../icons/BxBxsGridAlt";
import BxBxsPencil from "../icons/BxBxsPencil";
import BxsTrash from "../icons/BxsTrash";

type Props = {
  className?: string;
  children: React.ReactNode;
  title?: string;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editAction?: (() => void) | null;
  editMode?: boolean;
};

export default function DashboardCard({
  className,
  children,
  title,
  dashboardId,
  editAction = null,
  id,
  gridArea,
  onMutate,
  editMode,
}: Props) {
  const { isOpen, toggle } = useModal();

  function deleteCard() {
    fetch(`/api/dashboards/${dashboardId}/cards/${id}`, {
      method: "DELETE",
    }).then(() => {
      onMutate();
    });
  }

  function genGrid() {
    if (gridArea) {
      return {
        gridArea: `${gridArea.rowStart} / ${gridArea.columnStart} / ${gridArea.rowEnd} / ${gridArea.columnEnd}`,
      };
    } else {
      return {};
    }
  }

  return (
    <Card
      key={id}
      className={`${className} h-full overflow-y-auto scroll flex flex-col drag-handle`}
    >
      <div className="flex flex-col gap-4 justify-between items-center mb-2 pb-1 font-bold">
        <div className="flex flex-row justify-between">
          <h2 className="text-2xl ">{title ? title : "Card"}</h2>
          {editMode && (
            <div className="absolute top-2 right-2">
              {/* {editAction && (
              <Button onClick={editAction} className="p-1 mr-1 z-10">
                <BxBxsPencil />
              </Button>
            )} */}
              {/* <Button onClick={deleteCard} style="delete" className="p-1 z-10">
              <BxsTrash />
            </Button> */}
              <Button
                variant="destructive"
                onClick={deleteCard}
                className="p-1 z-10 rounded-sm h-8 w-8 flex items-center justify-center"
              >
                <Trash2 />
              </Button>
            </div>
          )}
        </div>
      </div>
      <div className="flex-1 items-stretch">{children}</div>

      {editMode && (
        <EditGridAreaModal
          dashboardId={dashboardId}
          cardId={id}
          onMutate={onMutate}
          isOpen={isOpen}
          toggle={toggle}
          gridArea={gridArea}
        />
      )}
    </Card>
  );
}
