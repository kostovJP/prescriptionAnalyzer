import { NextRequest } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const { summary, fileType = "summary" } = await request.json();

    if (!summary) {
      return Response.json({ error: "Summary is required" }, { status: 400 });
    }

    // Create the data directory path
    const dataDir = path.join(process.cwd(), "data");

    // Create filename based on type
    const fileExtension = fileType === "json" ? ".json" : ".txt";
    const fileName = `${fileType}_blood_report_${Date.now()}${fileExtension}`;
    const filePath = path.join(dataDir, fileName);

    // Create file content based on type
    let fileContent;
    if (fileType === "json") {
      // Assume summary is already a JSON string for structured data
      try {
        // Parse and re-stringify to ensure it's properly formatted JSON
        const jsonData =
          typeof summary === "string" ? JSON.parse(summary) : summary;
        fileContent = JSON.stringify(jsonData, null, 2);
      } catch (e) {
        // If parsing fails, treat as regular text but save as JSON
        fileContent = JSON.stringify({ content: summary }, null, 2);
      }
    } else {
      fileContent = `${fileType === "enhanced" ? "Enhanced Blood Report Analysis" : "Blood Report Summary"}\n\n${summary}`;
    }

    // Ensure the data directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Write the file to the data directory
    fs.writeFileSync(filePath, fileContent);

    return Response.json({
      success: true,
      file_path: filePath,
      file_name: fileName,
      message: "File saved successfully in data folder",
    });
  } catch (error) {
    console.error("Error processing summary to JSON:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
