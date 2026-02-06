// lib/data-service.ts
import type { BloodReportData } from "@/lib/types";

/**
 * Fetches blood report data from the API route which accesses the data folder
 */
export async function fetchBloodReportData(): Promise<BloodReportData> {
  try {
    // Fetch data from our API route which accesses the data folder
    const response = await fetch("/api/blood-report-data");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const jsonData: BloodReportData = await response.json();
    return jsonData;
  } catch (error) {
    console.error("Error fetching data:", error);
    // Return default data if the fetch fails
    return {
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
    };
  }
}
