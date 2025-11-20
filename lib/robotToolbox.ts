export let dexArmToolbox = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "DexArm",
      categorystyle: "procedure_category",
      contents: [
        {
          kind: "block",
          type: "go_home_block",
        },
        {
          kind: "block",
          type: "move_to_xyz_block",
        },
        {
          kind: "block",
          type: "move_relative_block",
        }, // Add other robot-specific custom blocks here
      ],
    },
  ],
};

export let mechArmToolbox = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "MechArm",
      categorystyle: "procedure_category",
      contents: [
        {
          kind: "block",
          type: "mecharm_reset_all_zero_block",
        },
        {
          kind: "block",
          type: "mecharm_control_joints_block",
        },
        {
          kind: "block",
          type: "mecharm_move_to_point_block",
        },
      ],
    },
  ],
};
