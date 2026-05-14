import { GoogleGenerativeAI } from "@google/generative-ai";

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

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

export async function analyzePrompt(prompt: string): Promise<{ name: string; parts: string[] }> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const analysisPrompt = `
      You are an expert mechanical engineer and CAD designer.
      Analyze the following user prompt for a 3D modeling project: "${prompt}"

      Determine a concise name for the project and break it down into logical individual parts that can be modeled in OpenSCAD and assembled together.

      Return ONLY a JSON object in this format:
      {
        "name": "Project Name",
        "parts": ["Part 1 Name", "Part 2 Name", ...]
      }
    `;

    const result = await model.generateContent(analysisPrompt);
    const response = await result.response;
    const text = response.text();

    // Extract JSON from potential markdown code blocks
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    throw new Error("Failed to parse project analysis");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback logic
    return {
      name: prompt.slice(0, 20) + " Project",
      parts: ["Main Body", "Sub Component"],
    };
  }
}

export async function generateSCAD(partName: string, projectContext: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const scadPrompt = `
      Generate high-quality, valid OpenSCAD code for a part named "${partName}" which is part of a project described as: "${projectContext}".

      Requirements:
      1. Use descriptive module names.
      2. Ensure the part has realistic dimensions in mm.
      3. Add comments explaining the geometry.
      4. If possible, make it parametric with variables.
      5. The code should be self-contained and render a single complete part.

      Return ONLY the OpenSCAD code. Do not include markdown code blocks or explanations.
    `;

    const result = await model.generateContent(scadPrompt);
    const response = await result.response;
    let text = response.text();

    // Clean up response
    text = text.replace(/```openscad/g, '').replace(/```scad/g, '').replace(/```/g, '').trim();

    return text;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    return `// Fallback SCAD for ${partName}
module ${partName.replace(/\s+/g, '_')}() {
  cube([20, 20, 20], center=true);
}
${partName.replace(/\s+/g, '_')}();`;
  }
}
