import Modal from "./Modal";

type Props = {
  dashboardId: string;
  toggle: () => void;
  isOpen: boolean;
  dashboards: any[];
  onChange: (id: string) => void;
};

export default function ChooseDashboardModal({
  dashboardId,
  toggle,
  isOpen,
  dashboards,
  onChange,
}: Props) {
  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      closButton={true}
      title="Choose Dashboard"
    >
      <div className="flex flex-col gap-4 max-h-72 overflow-y-scroll">
        {dashboards.map((dashboard: any) => (
          <button
            className={`border-0 ${
              dashboardId === dashboard.id ? "bg-slate-600" : "bg-slate-700"
            } text-white px-4 py-2 rounded-lg}`}
            onClick={() => {
              toggle();
              onChange(dashboard.id);
            }}
            key={dashboard.id}
          >
            {dashboard.name ? dashboard.name : "undefined"}
          </button>
        ))}
      </div>
    </Modal>
  );
}

/*
        <div className="flex flex-row gap-4">
          {data.map((dashboard: any) => (
            <button
              className={`border-0 ${
                currentDashboard ===
                data.findIndex((d: any) => d.id === dashboard.id)
                  ? "bg-slate-600"
                  : "bg-slate-700"
              } text-white px-4 py-2 rounded-lg}`}
              key={dashboard.id}
              onClick={() =>
                setCurrentDashboard(
                  data.findIndex((d: any) => d.id === dashboard.id)
                )
              }
            >
              {dashboard.name ? dashboard.name : "undefined"}
            </button>
          ))}
        </div>
*/
