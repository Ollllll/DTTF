import * as Blockly from "blockly";
import { javascriptGenerator } from "blockly/javascript";
import { DTSsetValue } from "./services/digitaltwinservice";

export const waitTime = async (seconds: number) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, seconds * 1000);
  });
};

export const setNodeToBoolean = (node: string, value: boolean) => {
  DTSsetValue(node, value.toString()).then((res) => {
    return res.json();
  });
};

export const getNodeValue = (node: string) => {
  fetch(
    `/api/external/digitaltwinservice/Database/GetValue?NodeName=${encodeURIComponent(
      node,
    )}`,
  ).then((res) => res.json());
};

export const get_node = (node: string) => {
  return node;
};

Blockly.Blocks["wait"] = {
  init: function () {
    this.jsonInit({
      message0: "wait %1 seconds",
      args0: [
        {
          type: "field_number",
          name: "SECONDS",
          value: 1,
          min: 0,
          precision: 0.1,
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 210,
      tooltip: "Pauses the program for a given number of seconds.",
      helpUrl: "",
    });
  },
};

javascriptGenerator.forBlock["wait"] = function (block: any, generator: any) {
  const seconds = block.getFieldValue("SECONDS");
  return `await waitTime(${seconds});\n`;
};

Blockly.Blocks["set-to"] = {
  init: function () {
    this.jsonInit({
      message0: "set %1to %2",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
        {
          type: "input_value",
          name: "VALUE2",
          check: "Boolean",
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 210,
      tooltip: "Sets input to output",
      helpUrl: "",
      inputsInline: true,
    });
  },
};

javascriptGenerator.forBlock["set-to"] = function (block: any, generator: any) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';
  const output =
    generator.valueToCode(block, "VALUE2", generator.ORDER_ATOMIC) || "false";

  return `setNodeToBoolean(${input}, ${output});\n`;
};

Blockly.Blocks["get-node"] = {
  init: function () {
    this.jsonInit({
      message0: "get %1",
      args0: [
        {
          type: "input_value",
          name: "VALUE1",
          check: "node",
        },
      ],
      output: "Boolean",
      colour: 210,
      tooltip: "Sets input to output",
      helpUrl: "",
      inputsInline: true,
    });
  },
};

javascriptGenerator.forBlock["get-node"] = function (
  block: any,
  generator: any,
) {
  const input =
    generator.valueToCode(block, "VALUE1", generator.ORDER_ATOMIC) || '""';

  return [`getNodeValue(${input})`, generator.ORDER_ATOMIC];
};
