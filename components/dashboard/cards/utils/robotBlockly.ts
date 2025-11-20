import * as Blockly from "blockly";
import { javascriptGenerator } from "blockly/javascript";
import { toast } from "react-toastify";

Blockly.Blocks["go_home_block"] = {
  init: function () {
    this.jsonInit({
      message0: "%1 Go Home",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 120,
      tooltip: "Sends a command to the robot to go to the home position.",
      helpUrl: "",
      inputsInLine: true,
    });
  },
};

javascriptGenerator.forBlock["go_home_block"] = function (
  block: any,
  generator: any,
) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';
  return `blocklyGoHome(${input});\n`;
};

Blockly.Blocks["move_to_xyz_block"] = {
  init: function () {
    this.jsonInit({
      type: "move_to_xyz_block",
      message0: "%1 Go to x: %2 y: %3 z: %4",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
        {
          type: "field_number",
          name: "X",
        },
        {
          type: "field_number",
          name: "Y",
        },
        {
          type: "field_number",
          name: "Z",
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 160,
      tooltip: "Moves the robot to the specified X, Y, Z coordinates.",
      helpUrl: "",
      inputsInLine: true,
    });
  },
};

javascriptGenerator.forBlock["move_to_xyz_block"] = function (
  block: any,
  generator: any,
) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';
  const x = block.getFieldValue("X");
  const y = block.getFieldValue("Y");
  const z = block.getFieldValue("Z");
  return `blocklyMoveTo(${input},${x}, ${y}, ${z});\n`;
};

Blockly.Blocks["mecharm_reset_all_zero_block"] = {
  init: function () {
    this.jsonInit({
      message0: "%1 Mecharm: Reset",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 120,
      tooltip: "Sends a command to the mecharm robot to reset all joints to 0.",
      helpUrl: "",
      inputsInLine: true,
    });
  },
};

Blockly.Blocks["move_relative_block"] = {
  init: function () {
    this.jsonInit({
      type: "move_relative_block",
      message0: "%1 Move relative x: %2 y: %3 z: %4",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
        {
          type: "field_number",
          name: "X",
        },
        {
          type: "field_number",
          name: "Y",
        },
        {
          type: "field_number",
          name: "Z",
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 160,
      tooltip: "Moves the robot relative distance X, Y, Z.",
      helpUrl: "",
      inputsInLine: true,
    });
  },
};

javascriptGenerator.forBlock["mecharm_reset_all_zero_block"] = function (
  block: any,
  generator: any,
) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';
  return `blocklyMecharmReset(${input});\n`;
};

Blockly.Blocks["mecharm_control_joints_block"] = {
  init: function () {
    this.jsonInit({
      type: "mecharm_control_joints_block",
      message0: "%1 Joint %2 Direction %3",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
        {
          type: "field_dropdown", // Dropdown for the joint index (1 to 6)
          name: "JOINT_INDEX",
          options: [
            ["1", "1"],
            ["2", "2"],
            ["3", "3"],
            ["4", "4"],
            ["5", "5"],
            ["6", "6"],
          ],
        },
        {
          type: "field_dropdown", // Dropdown for increment or decrement
          name: "DIRECTION",
          options: [
            ["increment", "increment"],
            ["decrement", "decrement"],
          ],
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 160,
      tooltip:
        "Control a specific joint by incrementing or decrementing its angle.",
      helpUrl: "",
      inputsInLine: true,
    });
  },
};

javascriptGenerator.forBlock["mecharm_control_joints_block"] = function (
  block: any,
  generator: any,
) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';
  const joint = block.getFieldValue("JOINT_INDEX");
  const direction = block.getFieldValue("DIRECTION");
  return `blocklyMecharmControlJoint(${input}, ${joint}, "${direction}");\n`;
};

Blockly.Blocks["mecharm_move_to_point_block"] = {
  init: function () {
    this.jsonInit({
      type: "mecharm_move_to_point_block",
      message0:
        "%1 Move to joint 1: %2 joint 2: %3 joint 3: %4 joint 4: %5 joint 5: %6 joint 6: %7",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
        {
          type: "field_number",
          name: "JOINT_1",
        },
        {
          type: "field_number",
          name: "JOINT_2",
        },
        {
          type: "field_number",
          name: "JOINT_3",
        },
        {
          type: "field_number",
          name: "JOINT_4",
        },
        {
          type: "field_number",
          name: "JOINT_5",
        },
        {
          type: "field_number",
          name: "JOINT_6",
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 160,
      tooltip:
        "Move the MechArm to a specific position by specifying joint angles.",
      helpUrl: "",
      inputsInLine: true,
    });
  },
};

javascriptGenerator.forBlock["mecharm_move_to_point_block"] = function (
  block: any,
  generator: any,
) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';
  const joint_1 = block.getFieldValue("JOINT_1");
  const joint_2 = block.getFieldValue("JOINT_2");
  const joint_3 = block.getFieldValue("JOINT_3");
  const joint_4 = block.getFieldValue("JOINT_4");
  const joint_5 = block.getFieldValue("JOINT_5");
  const joint_6 = block.getFieldValue("JOINT_6");

  const code = `blocklyMecharmMoveToPoint(${input}, ${joint_1}, ${joint_2}, ${joint_3}, ${joint_4}, ${joint_5}, ${joint_6});\n`;

  return code;
};

javascriptGenerator.forBlock["move_relative_block"] = function (
  block: any,
  generator: any,
) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';
  const x = block.getFieldValue("X");
  const y = block.getFieldValue("Y");
  const z = block.getFieldValue("Z");
  return `blocklyMoveRelative(${input},${x}, ${y}, ${z});\n`;
};

export const blocklyGoHome = async (robotName: string) => {
  try {
    const response = await fetch(
      `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent("dexarm/go_home")}`,
      {
        method: "POST",
      },
    );

    if (response.ok) {
      toast.success("Robot going home!", { type: "success" });
    } else {
      toast.error("Failed to send command to the robot", { type: "error" });
    }
  } catch (error) {
    toast.error("Error sending command to the robot", { type: "error" });
  }
};

export const blocklyMoveTo = async (
  robotName: string,
  x: number,
  y: number,
  z: number,
) => {
  const commandPath = `dexarm/move_to?x=${x}&y=${y}&z=${z}`;
  try {
    const response = await fetch(
      `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent(commandPath)}`,
      {
        method: "POST",
      },
    );

    if (response.ok) {
      toast.success(`Robot moving to x:${x}, y:${y}, z:${z}!`, {
        type: "success",
      });
    } else {
      toast.error("Failed to send move command to the robot", {
        type: "error",
      });
    }
  } catch (error) {
    toast.error("Error sending move command to the robot", { type: "error" });
  }
};

export const blocklyMecharmReset = async (robotName: string) => {
  try {
    const response = await fetch(
      `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent("mecharm/reset")}`,
      {
        method: "POST",
      },
    );

    if (response.ok) {
      toast.success("Robot reset successful!", { type: "success" });
    } else {
      toast.error("Failed to send command to the robot", { type: "error" });
    }
  } catch (error) {
    toast.error("Error sending command to the robot", { type: "error" });
  }
};

export const blocklyMecharmControlJoint = async (
  robotName: string,
  joint: number,
  direction: string,
) => {
  const commandPath = `mecharm/control_joint?joint=${joint}&direction=${direction}`;
  try {
    const response = await fetch(
      `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent(commandPath)}`,
      {
        method: "POST",
      },
    );

    if (response.ok) {
      toast.success(`Joint ${joint} movement successful!`, { type: "success" });
    } else {
      toast.error("Failed to send command to the robot", { type: "error" });
    }
  } catch (error) {
    toast.error("Error sending command to the robot", { type: "error" });
  }
};

export const blocklyMoveRelative = async (
  robotName: string,
  x: number,
  y: number,
  z: number,
) => {
  const commandPath = `dexarm/move_relative?x=${x}&y=${y}&z=${z}`;
  try {
    const response = await fetch(
      `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent(commandPath)}`,
      {
        method: "POST",
      },
    );

    if (response.ok) {
      toast.success(`Relative move successful!`, { type: "success" });
    } else {
      toast.error("Failed to send move command to the robot", {
        type: "error",
      });
    }
  } catch (error) {
    toast.error("Error sending move command to the robot", { type: "error" });
  }
};

export const blocklyMecharmMoveToPoint = async (
  robotName: string,
  joint_1: number,
  joint_2: number,
  joint_3: number,
  joint_4: number,
  joint_5: number,
  joint_6: number,
) => {
  const validateJointAngle = (angle: number) => {
    if (angle < -150 || angle > 150) {
      return false;
    }
    return true;
  };

  if (
    ![joint_1, joint_2, joint_3, joint_4, joint_5, joint_6].every(
      validateJointAngle,
    )
  ) {
    toast.error("Joint angles must be between -150 and 150 degrees.", {
      type: "error",
    });
    return;
  }

  const commandPath = `mecharm/move?joint_1=${joint_1}&joint_2=${joint_2}&joint_3=${joint_3}&joint_4=${joint_4}&joint_5=${joint_5}&joint_6=${joint_6}`;
  try {
    const response = await fetch(
      `/api/external/digitaltwinservice/Robot/ControlRobot?robotName=${encodeURIComponent(robotName)}&commandPath=${encodeURIComponent(commandPath)}`,
      {
        method: "POST",
      },
    );

    if (response.ok) {
      toast.success("Move to point successful!", { type: "success" });
    } else {
      toast.error("Failed to send command to the robot", { type: "error" });
    }
  } catch (error) {
    toast.error("Error sending command to the robot", { type: "error" });
  }
};

if (typeof window !== "undefined") {
  (window as any).blocklyMecharmReset = blocklyMecharmReset;
  (window as any).blocklyGoHome = blocklyGoHome;
  (window as any).blocklyMoveTo = blocklyMoveTo;
  (window as any).blocklyMoveRelative = blocklyMoveRelative;
  (window as any).blocklyMecharmControlJoint = blocklyMecharmControlJoint;
  (window as any).blocklyMecharmMoveToPoint = blocklyMecharmMoveToPoint;
}
