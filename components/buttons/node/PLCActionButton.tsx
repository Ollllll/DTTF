import { DTSsetValue } from "../../../lib/services/digitaltwinservice";
import { TButtonCardButtonPLCCommand } from "../../../lib/types/DashboardCard";

type Props = {
  data: TButtonCardButtonPLCCommand;
  className?: string;
  onContextMenu?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
};

export default function PLCActionButton({
  data,
  className,
  onContextMenu,
}: Props) {
  function onClick() {
    DTSsetValue(data.nodeName, data.value)
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        // console.log(res);
      })
      .catch((err) => {
        // console.log(err);
      });
  }

  return (
    <button
      className={className}
      onClick={onClick}
      onContextMenu={onContextMenu}
    >
      {data.label}
    </button>
  );
}
