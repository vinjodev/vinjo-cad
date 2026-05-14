export interface ModelPart {
  id: string;
  name: string;
  code: string;
  status: "Pending" | "Generating" | "Ready";
}

export interface GenerationState {
  projectId: string;
  projectName: string;
  parts: ModelPart[];
  currentPartIndex: number;
  totalParts: number;
}

export function analyzePrompt(prompt: string): { name: string; parts: string[] } {
  const lowerPrompt = prompt.toLowerCase();

  if (lowerPrompt.includes("desk organizer")) {
    return {
      name: "Desk Organizer",
      parts: ["Main Base", "Phone Stand Slot", "Pen Holder Slot", "Paperclip Tray"],
    };
  } else if (lowerPrompt.includes("keyboard")) {
    return {
      name: "Keyboard Case",
      parts: ["Bottom Case", "Top Frame", "Switch Plate"],
    };
  } else if (lowerPrompt.includes("pump")) {
    return {
      name: "Water Pump",
      parts: ["Impeller", "Volute Casing", "Inlet Flange", "Outlet Flange"],
    };
  }

  // Default generic parts
  return {
    name: prompt.slice(0, 20) + " Project",
    parts: ["Part A", "Part B"],
  };
}

export function generateSCAD(partName: string): string {
  return `// Generated SCAD for ${partName}
module ${partName.replace(/\s+/g, '_')}() {
  // AI-generated geometry logic
  difference() {
    cube([100, 50, 10], center=true);
    cylinder(h=20, d=5, center=true);
  }
}

${partName.replace(/\s+/g, '_')}();`;
}
