import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    // Path to the fixed data file
    const dataPath = path.join(
      process.cwd(),
      "data",
      "current-blood-report.json",
    );

    // Read the JSON file
    const jsonData = fs.readFileSync(dataPath, "utf8");
    const parsedData = JSON.parse(jsonData);

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("Error reading blood report data:", error);

    // Return error if the fixed data file is not found
    return NextResponse.json(
      {
        error: "Failed to load blood report data",
        patient_info: {
          name: null,
          age: null,
          gender: null,
          patient_id: null,
          report_date: null,
          lab_name: "Sample Diagnostic Lab",
        },
        test_results: {},
        abnormal_flags: ["Could not load data from source"],
        overall_summary:
          "Unable to load blood report data. Please try again later.",
        confidence_level: "Low",
      },
      { status: 500 },
    );
  }
}
