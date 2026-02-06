import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    // Path to the data folder
    const dataPath = path.join(
      process.cwd(),
      "data",
      "json_blood_report_1770378487954.json",
    );

    // Read the JSON file
    const jsonData = fs.readFileSync(dataPath, "utf8");
    const parsedData = JSON.parse(jsonData);

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("Error reading blood report data:", error);

    // Fallback: return the public JSON if the data folder version is not available
    try {
      const publicDataPath = path.join(
        process.cwd(),
        "public",
        "blood_report_analysis_1770302469705.json",
      );
      const jsonData = fs.readFileSync(publicDataPath, "utf8");
      const parsedData = JSON.parse(jsonData);

      return NextResponse.json(parsedData);
    } catch (fallbackError) {
      console.error("Error reading fallback data:", fallbackError);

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
}
