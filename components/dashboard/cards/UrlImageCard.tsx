/* eslint-disable @next/next/no-img-element */
import useModal from "../../../lib/hooks/useModal";
import { TGridArea, TUrlImageCard } from "../../../lib/types/DashboardCard";
import EditUrlImageCardModal from "../../form/modals/card/EditUrlImageCardModal";
import DashboardCard from "../DashboardCard";

type Props = {
  title: string;
  card: TUrlImageCard;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

export default function UrlImageCard({
  card,
  dashboardId,
  id,
  title,
  gridArea,
  onMutate,
  editMode,
}: Props) {
  let { isOpen, toggle } = useModal();

  console.log(card);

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
      <div className="flex flex-row justify-center items-center">
        <img src={card.url} alt={card.alt} width={500} height={500} />
      </div>
      <EditUrlImageCardModal
        dashboardId={dashboardId}
        onMutate={onMutate}
        toggle={toggle}
        cardId={id}
        title={title}
        data={card}
        isOpen={isOpen}
      />
    </DashboardCard>
  );
}
