/* eslint-disable @next/next/no-img-element */
import { Unity, useUnityContext } from "react-unity-webgl";
import useModal from "../../../lib/hooks/useModal";
import {
  TGridArea,
  TUrlModelCard,
  TUrlUnityCard,
} from "../../../lib/types/DashboardCard";
import EditUrlUnityCardModal from "../../form/modals/card/EditUrlUnityCardModal";
import DashboardCard from "../DashboardCard";

type Props = {
  title: string;
  card: TUrlUnityCard;
  dashboardId: string;
  id: string;
  gridArea?: TGridArea;
  onMutate: () => void;
  editMode?: boolean;
};

export default function UrlUnityCard({
  card,
  dashboardId,
  id,
  title,
  gridArea,
  onMutate,
  editMode,
}: Props) {
  console.log(card);
  const { isOpen, toggle } = useModal();
  const { unityProvider } = useUnityContext({
    loaderUrl: card.loaderUrl,
    dataUrl: card.dataUrl,
    frameworkUrl: card.frameworkUrl,
    codeUrl: card.buildUrl,
  });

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
      <Unity
        unityProvider={unityProvider}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
      <EditUrlUnityCardModal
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
