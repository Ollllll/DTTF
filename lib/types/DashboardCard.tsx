import { ToolboxInfo } from "blockly/core/utils/toolbox";
import { toolbox as defaultToolbox } from "../toolbox";
import { dexArmToolbox, mechArmToolbox } from "lib/robotToolbox";

class TGridArea {
  rowStart: number;
  rowEnd: number;
  columnStart: number;
  columnEnd: number;

  constructor(
    rowStart: number,
    rowEnd: number,
    columnStart: number,
    columnEnd: number,
  ) {
    this.rowStart = rowStart;
    this.rowEnd = rowEnd;
    this.columnStart = columnStart;
    this.columnEnd = columnEnd;
  }
}

class TDashboardCard {
  description?: string;
  type: string;

  constructor() {
    this.type = "empty";
  }
}

class TRobotCard {
  description?: string;
  type: string;

  constructor() {
    this.type = "robot";
  }
}

class TGraphCard extends TDashboardCard {
  nodeNames: string[];

  constructor(nodeNames: string[]) {
    super();
    this.nodeNames = nodeNames;
    this.type = "graph";
  }
}

class TTwtichCard extends TDashboardCard {
  streamer: string;

  constructor(streamer: string) {
    super();
    this.streamer = streamer;
    this.type = "twitch";
  }
}

class TUrlImageCard extends TDashboardCard {
  url: string;
  alt: string;

  constructor(url: string, alt: string) {
    super();
    this.url = url;
    this.alt = alt;
    this.type = "urlimage";
  }
}

class TUrlModelCard extends TDashboardCard {
  url: string;
  alt: string;

  constructor(url: string, alt: string) {
    super();
    this.url = url;
    this.alt = alt;
    this.type = "urlmodel";
  }
}

class TUrlUnityCard extends TDashboardCard {
  frameworkUrl: string;
  loaderUrl: string;
  buildUrl: string;
  dataUrl: string;

  constructor(
    frameworkUrl: string,
    loaderUrl: string,
    buildUrl: string,
    dataUrl: string,
  ) {
    super();
    this.frameworkUrl = frameworkUrl;
    this.loaderUrl = loaderUrl;
    this.buildUrl = buildUrl;
    this.dataUrl = dataUrl;
    this.type = "urlunity";
  }
}

class TButtonCard extends TDashboardCard {
  buttons: TButtonCardButton[];

  constructor(buttons: TButtonCardButton[]) {
    super();
    this.buttons = buttons;
    this.type = "button";
  }

  addButton(button: TButtonCardButton) {
    this.buttons.push(button);
  }

  replaceButton(index: number, button: TButtonCardButton) {
    this.buttons[index] = button;
  }
}

class TButtonCardButton {
  label: string;
  type: string;

  constructor(label: string) {
    this.label = label;
    this.type = "empty";
  }
}

class TButtonCardButtonPLCCommand extends TButtonCardButton {
  nodeName: string;
  value: string;

  constructor(label: string, nodeName: string, value: string) {
    super(label);
    this.nodeName = nodeName;
    this.value = value;
    this.type = "plc";
  }
}

class TBlocklyCard extends TDashboardCard {
  plcs: TBlocklyCardButton[];
  robots: TBlocklyCardButton[];
  toolbox: ToolboxInfo;
  workspace: string;

  combinedToolbox = {
    kind: "categoryToolbox",
    contents: [
      ...defaultToolbox.contents,
      ...dexArmToolbox.contents,
      ...mechArmToolbox.contents,
    ],
  };

  constructor(plcs: TBlocklyCardButton[], robots: TBlocklyCardButton[]) {
    super();
    this.plcs = plcs;
    this.robots = robots;
    this.type = "blockly";
    this.toolbox = this.combinedToolbox;
    this.workspace = "";
  }

  addPLC(plc: TBlocklyCardButton) {
    this.plcs.push(plc);
  }

  addRobot(robot: TBlocklyCardButton) {
    this.robots.push(robot);
  }
}

class TBlocklyCardButton {
  label: string;
  type: string;
  nodes: string[];

  constructor(label: string, nodes: string[]) {
    this.label = label;
    this.type = "empty";
    this.nodes = nodes;
  }
}

class TBlocklyCardButtonRobotCommand extends TBlocklyCardButton {
  constructor(label: string, nodes: string[]) {
    super(label, nodes);
    this.type = "robot";
  }
}

class TBlocklyCardButtonPLCCommand extends TBlocklyCardButton {
  constructor(label: string, nodes: string[]) {
    super(label, nodes);
    this.type = "plc";
  }
}

export {
  TButtonCard,
  TButtonCardButton,
  TButtonCardButtonPLCCommand,
  TDashboardCard,
  TGraphCard,
  TGridArea,
  TRobotCard,
  TTwtichCard,
  TUrlImageCard,
  TUrlModelCard,
  TUrlUnityCard,
  // TGridArea,
  TBlocklyCard,
  TBlocklyCardButton,
  TBlocklyCardButtonPLCCommand,
  TBlocklyCardButtonRobotCommand,
};
