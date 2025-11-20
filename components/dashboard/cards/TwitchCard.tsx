import { TwitchPlayer } from "react-twitch-embed";
import useModal from "../../../lib/hooks/useModal";
import { TGridArea, TTwtichCard } from "../../../lib/types/DashboardCard";
import EditTwitchCardModal from "../../form/modals/card/EditTwitchCardModal";
import DashboardCard from "../DashboardCard";

type Props = {
  title: string;
  card: TTwtichCard;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

export default function TwitchCard({
  card,
  dashboardId,
  id,
  title,
  gridArea,
  onMutate,
  editMode,
}: Props) {
  let { isOpen, toggle } = useModal();

  return (
    <DashboardCard
      title={title}
      dashboardId={dashboardId}
      className="min-h-max"
      id={id}
      onMutate={onMutate}
      editAction={toggle}
      gridArea={gridArea}
      editMode={editMode}
    >
      <TwitchPlayer
        channel={card.streamer}
        muted
        id={id}
        height="100%"
        width="100%"
      />
      <EditTwitchCardModal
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
