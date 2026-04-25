export type Product = {
  name: string;
  description: string;
  category: "chocolate" | "machinery";
};

export const chocolateProducts: Product[] = [
  { name: "Chocolate Tempering Machine", description: "Continuous tempering for glossy, snap-perfect chocolate.", category: "chocolate" },
  { name: "Enrobing Line", description: "Uniform coating for bars, biscuits, and pralines.", category: "chocolate" },
  { name: "Cooling Tunnel", description: "Multi-zone cooling for stable crystal structure.", category: "chocolate" },
  { name: "Chocolate Depositor", description: "Precision dosing for moulds, shells, and fillings.", category: "chocolate" },
  { name: "Melangeur", description: "Stone-grinding refinement for premium couverture.", category: "chocolate" },
  { name: "Conche Machine", description: "Aroma development and viscosity control.", category: "chocolate" },
  { name: "Chocolate Pump", description: "Heated, sanitary pumps for viscous masses.", category: "chocolate" },
  { name: "Storage Tank", description: "Jacketed, agitated tanks with PID temperature control.", category: "chocolate" },
  { name: "Wrapping Machine", description: "High-speed flow-wrap for bars and tablets.", category: "chocolate" },
  { name: "Ball Mill", description: "Fine refining for fillings, creams, and compounds.", category: "chocolate" },
  { name: "Moulding Line", description: "Fully automatic chocolate bar moulding line.", category: "chocolate" },
  { name: "One-Shot Depositor", description: "Simultaneous shell and filling deposit in a single shot.", category: "chocolate" },
];

export const machineryProducts: Product[] = [
  { name: "Hydraulic Press", description: "High-tonnage forming and stamping for heavy industry.", category: "machinery" },
  { name: "Belt Conveyor", description: "Custom-engineered transport for bulk material handling.", category: "machinery" },
  { name: "Industrial Crusher", description: "Primary and secondary crushing of aggregates and ores.", category: "machinery" },
  { name: "Vibrating Screen", description: "Multi-deck screening for accurate particle separation.", category: "machinery" },
  { name: "Screw Conveyor", description: "Sealed transport for powders, granules, and sludges.", category: "machinery" },
  { name: "Mixing Drum", description: "Heavy-duty rotary mixers for batch processing.", category: "machinery" },
  { name: "Rotary Dryer", description: "Continuous drying for high-moisture materials.", category: "machinery" },
  { name: "Bucket Elevator", description: "Vertical lift for bulk solids with minimal spillage.", category: "machinery" },
  { name: "Cooling Conveyor", description: "Forced-air cooling integrated with transport.", category: "machinery" },
  { name: "Industrial Pump", description: "Centrifugal and positive-displacement industrial pumps.", category: "machinery" },
  { name: "Plate Bending Machine", description: "Three- and four-roll bending for heavy plate.", category: "machinery" },
  { name: "Material Handling Crane", description: "Custom EOT cranes for plant logistics.", category: "machinery" },
];
