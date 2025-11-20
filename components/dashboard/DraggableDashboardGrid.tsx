import React, { useState } from "react";
// @ts-ignore
import { Floor } from "@matterport/sdk";
import RGL, { WidthProvider } from "react-grid-layout";
import { toast } from "react-toastify";
import { postFetcher } from "../../lib/fetcher";
import BlocklyCard from "./cards/BlocklyCard";
import ButtonCard from "./cards/ButtonCard";
import GraphCard from "./cards/GraphCard";
import RobotCard from "./cards/RobotCard";
import TwitchCard from "./cards/TwitchCard";
import UrlImageCard from "./cards/UrlImageCard";
import UrlModelCard from "./cards/UrlModelCard";
import UrlUnityCard from "./cards/UrlUnityCard";

const ReactGridLayout = WidthProvider(RGL);

type Props = {
  dashboard: any;
  onMutate: () => void;
  editMode: boolean;
};

export default function DraggableDashboardGrid({
  dashboard,
  onMutate,
  editMode,
}: Props) {
  console.log(dashboard);

  function renderCard(card: any, dashboardId: string, editMode: boolean) {
    console.log(card.data.type);
    switch (card.data.type) {
      case "robot":
        return (
          <RobotCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            // card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
      case "blockly":
        return (
          <BlocklyCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
      case "button":
        return (
          <ButtonCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
      case "twitch":
        return (
          <TwitchCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
      case "urlimage":
        return (
          <UrlImageCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
      case "urlmodel":
        return (
          <UrlModelCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
      case "graph":
        return (
          <GraphCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
      case "urlunity":
        return (
          <UrlUnityCard
            title={card.name}
            id={card.id}
            key={card.id}
            dashboardId={dashboardId}
            card={card.data}
            gridArea={card.gridArea}
            onMutate={onMutate}
            editMode={editMode}
          />
        );
    }
  }

  const l = dashboard.layout
    ? dashboard.layout
    : dashboard.cards.map((card: any, i: number) => {
        return {
          x: (i * 4) % 12,
          y: Math.floor(i / 12),
          w: 4,
          h: 12,
          minH: 12,
          minW: 4,
          i: card.id,
          resizeHandles: ["se"],
        };
      });

  function onLayoutChange(layout: any) {
    if (l == layout) return;
    if (!editMode) return;

    layout.forEach((l: any) => {
      l.w = l.w < 4 ? 4 : l.w;
      l.h = l.h < 12 ? 12 : l.h;
      l.minH = 12;
      l.minW = 4;
      l.isResizable = null;
      l.isDraggable = null;
    });

    postFetcher(`/api/dashboards/${dashboard.id}/layout`, layout)
      .then(() => {
        toast.success("Layout successfully saved", { autoClose: 500 });
      })
      .catch((e) => {
        toast.error("Error saving layout");
      });
  }

  return (
    <ReactGridLayout
      className="layout"
      layout={l}
      cols={12}
      // items={dashboard.cards.length}
      onLayoutChange={onLayoutChange}
      rowHeight={20}
      isResizable={editMode}
      isDraggable={editMode}
      draggableHandle=".drag-handle"
    >
      {dashboard.cards.map((card: any) => (
        <div key={card.id} className="h-full w-full">
          {renderCard(card, dashboard.id, editMode)}
        </div>
      ))}
    </ReactGridLayout>
  );
}
