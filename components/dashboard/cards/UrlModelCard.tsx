/* eslint-disable @next/next/no-img-element */
import dynamic from "next/dynamic";
import useModal from "../../../lib/hooks/useModal";
import { TGridArea, TUrlModelCard } from "../../../lib/types/DashboardCard";
import EditUrlModelCardModal from "../../form/modals/card/EditUrlModelCardModal";
import DashboardCard from "../DashboardCard";

type Props = {
  title: string;
  card: TUrlModelCard;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

const DynamicModel = dynamic(() => import("./utils/Model"), { ssr: false });

export default function UrlModelCard({
  card,
  dashboardId,
  id,
  title,
  gridArea,
  onMutate,
  editMode,
}: Props) {
  const { isOpen, toggle } = useModal();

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
      <DynamicModel url={card.url} alt={card.alt} />
      <EditUrlModelCardModal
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
