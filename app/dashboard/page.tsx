"use client";

import { useState, useEffect } from "react";
import { fetchBloodReportData } from "@/lib/data-service";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Pie,
  PieChart,
  Sector,
} from "recharts";

// Import types from the shared types file
import type { BloodReportData } from "@/lib/types";

export default function DashboardPage() {
  const [data, setData] = useState<BloodReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedData = await fetchBloodReportData();
        setData(fetchedData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load blood report data");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-4 bg-white min-h-screen">
        <h1 className="text-2xl font-bold mb-6">
          Diagnostic Laboratory Dashboard
        </h1>
        <p>Loading blood report data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4 bg-white min-h-screen">
        <h1 className="text-2xl font-bold mb-6">
          Diagnostic Laboratory Dashboard
        </h1>
        <p className="text-red-500">{error}</p>
        <Button onClick={() => window.location.reload()} className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mx-auto p-4 bg-white min-h-screen">
        <h1 className="text-2xl font-bold mb-6">
          Diagnostic Laboratory Dashboard
        </h1>
        <p>No data available</p>
      </div>
    );
  }

  // Prepare chart data from test results
  const chartData = Object.entries(data.test_results)
    .filter(([_, testResult]) => testResult.value !== null)
    .map(([testName, testResult]) => ({
      testName: testName.replace(/_/g, " ").toUpperCase(),
      value: testResult.value,
      unit: testResult.unit,
      status: testResult.status,
      referenceRange: testResult.reference_range,
    }));

  // Prepare data for blood cell types chart
  const bloodCellTypesData = [
    {
      name: "RBC Count",
      value: data.test_results.rbc_count?.value || 0,
      status: data.test_results.rbc_count?.status,
    },
    {
      name: "Total WBC",
      value: data.test_results.total_wbc?.value || 0,
      status: data.test_results.total_wbc?.status,
    },
    {
      name: "Platelets",
      value: data.test_results.platelets?.value || 0,
      status: data.test_results.platelets?.status,
    },
  ].filter((item) => item.value !== 0);

  // Prepare data for metabolic markers chart
  const metabolicMarkersData = [
    {
      name: "Hemoglobin",
      value: data.test_results.hemoglobin?.value || 0,
      status: data.test_results.hemoglobin?.status,
    },
    {
      name: "Blood Sugar Fasting",
      value: data.test_results.blood_sugar_fasting?.value || 0,
      status: data.test_results.blood_sugar_fasting?.status,
    },
    {
      name: "Cholesterol Total",
      value: data.test_results.cholesterol_total?.value || 0,
      status: data.test_results.cholesterol_total?.status,
    },
  ].filter((item) => item.value !== 0);

  // Prepare data for test values overview chart (using top 6 most significant tests)
  const testValuesOverviewData = Object.entries(data.test_results)
    .filter(([_, testResult]) => testResult.value !== null)
    .sort(
      (a, b) =>
        Math.abs(
          (b[1].value || 0) -
            (parseFloat(b[1].reference_range?.split("-")[0] || "0") || 0),
        ) -
        Math.abs(
          (a[1].value || 0) -
            (parseFloat(a[1].reference_range?.split("-")[0] || "0") || 0),
        ),
    )
    .slice(0, 6) // Top 6 most significant deviations
    .map(([testName, testResult]) => ({
      name: testName.replace(/_/g, " "),
      value: testResult.value || 0,
      unit: testResult.unit,
      status: testResult.status,
      referenceRange: testResult.reference_range,
    }));

  // Prepare data for health status distribution (normal vs abnormal)
  const healthStatusDistributionData = [
    {
      name: "Normal Results: ",
      value: Object.values(data.test_results).filter(
        (result) => result.status?.toLowerCase() === "normal",
      ).length,
      fill: "#22c55e", // green
    },
    {
      name: "Abnormal Results:",
      value: Object.values(data.test_results).filter(
        (result) =>
          result.status?.toLowerCase() !== "normal" && result.status !== null,
      ).length,
      fill: "#ef4444", // red
    },
  ];

  // Get status badge variant based on status
  const getStatusVariant = (status: string | null) => {
    if (!status) return "secondary";
    switch (status.toLowerCase()) {
      case "normal":
        return "success";
      case "low":
      case "high":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <div className="container mx-auto p-4 bg-white min-h-screen">
      {/* Header Section */}
      <header className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Diagnostic Laboratory Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Comprehensive Blood Report Analysis
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            // Create a JSON blob from the current blood report data
            const dataStr = JSON.stringify(data, null, 2);
            const dataUri =
              "data:application/json;charset=utf-8," +
              encodeURIComponent(dataStr);

            // Create a temporary link element
            const exportFileDefaultName = `blood-report-${data?.patient_info.patient_id || "unknown"}.json`;
            const linkElement = document.createElement("a");
            linkElement.setAttribute("href", dataUri);
            linkElement.setAttribute("download", exportFileDefaultName);
            linkElement.style.display = "none";
            document.body.appendChild(linkElement);
            linkElement.click();
            document.body.removeChild(linkElement);
          }}
          className="flex items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-download"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" x2="12" y1="15" y2="3" />
          </svg>
          Download Report
        </Button>
      </header>

      {/* Patient Information Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Patient Information</span>
            <Badge variant="outline">{data.confidence_level} Confidence</Badge>
          </CardTitle>
          <CardDescription>Basic details from the blood report</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <h3 className="font-semibold text-gray-700">Patient Name</h3>
              <p className="text-gray-900">
                {data.patient_info.name || "Not provided"}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700">Age</h3>
              <p className="text-gray-900">
                {data.patient_info.age || "Not provided"}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700">Gender</h3>
              <p className="text-gray-900">
                {data.patient_info.gender || "Not provided"}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700">Patient ID</h3>
              <p className="text-gray-900">
                {data.patient_info.patient_id || "Not provided"}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700">Report Date</h3>
              <p className="text-gray-900">
                {data.patient_info.report_date || "Not provided"}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700">Lab Name</h3>
              <p className="text-gray-900">
                {data.patient_info.lab_name || "Not provided"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Overall Health Summary</CardTitle>
          <CardDescription>
            Automated analysis of the blood report
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700">{data.overall_summary}</p>
          {data.abnormal_flags.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold text-gray-700 mb-2">
                Abnormal Flags:
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                {data.abnormal_flags.map((flag, index) => (
                  <li key={index} className="text-red-600">
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Test Results Grid */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Detailed Test Results</CardTitle>
          <CardDescription>
            Complete breakdown of all tests performed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Object.entries(data.test_results).map(
              ([testName, testResult]) =>
                testResult.value !== null && (
                  <div
                    key={testName}
                    className="border border-dashed border-neutral-300 p-4 bg-gray-50"
                  >
                    <h3 className="font-semibold text-gray-800 capitalize">
                      {testName.replace(/_/g, " ")}
                    </h3>
                    <div className="mt-2">
                      <p className="text-2xl font-bold text-gray-900">
                        {testResult.value !== null ? testResult.value : "N/A"}
                        <span className="text-sm font-normal text-gray-600 ml-1">
                          {testResult.unit}
                        </span>
                      </p>
                      <div className="flex items-center mt-2">
                        <Badge variant={getStatusVariant(testResult.status)}>
                          {testResult.status || "N/A"}
                        </Badge>
                        {testResult.reference_range && (
                          <span className="ml-2 text-sm text-gray-600">
                            Ref: {testResult.reference_range}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ),
            )}
          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Blood Cell Types Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Blood Cell Counts</CardTitle>
            <CardDescription>
              Major blood cell types measured in the report
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Value" },
                RBC: { label: "RBC Count", color: "#22c55e" },
                WBC: { label: "Total WBC", color: "#3b82f6" },
                Platelets: { label: "Platelets", color: "#ef4444" },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bloodCellTypesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="value" name="Count">
                    {bloodCellTypesData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.name.includes("RBC")
                            ? "#22c55e"
                            : entry.name.includes("WBC")
                              ? "#3b82f6"
                              : "#ef4444"
                        }
                        opacity={entry.status === "Normal" ? 1 : 0.7}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Metabolic Markers Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Metabolic Markers</CardTitle>
            <CardDescription>
              Key metabolic indicators from the blood test
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Value" },
                Hemoglobin: { label: "Hemoglobin", color: "#dc2626" },
                Glucose: { label: "Blood Sugar", color: "#f59e0b" },
                Cholesterol: { label: "Cholesterol", color: "#8b5cf6" },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metabolicMarkersData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="value" name="Level">
                    {metabolicMarkersData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.name.includes("Hemoglobin")
                            ? "#dc2626"
                            : entry.name.includes("Sugar")
                              ? "#f59e0b"
                              : "#8b5cf6"
                        }
                        opacity={entry.status === "Normal" ? 1 : 0.7}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Additional Visualization Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Medical Test Values Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Test Values Overview</CardTitle>
            <CardDescription>
              Top significant test values from the blood report
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Value" },
                ...testValuesOverviewData.reduce(
                  (acc, item) => ({
                    ...acc,
                    [item.name]: {
                      label: item.name,
                      color: item.status === "Normal" ? "#22c55e" : "#ef4444",
                    },
                  }),
                  {},
                ),
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={testValuesOverviewData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="value" name="Value">
                    {testValuesOverviewData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.status === "Normal" ? "#22c55e" : "#ef4444"}
                        opacity={entry.status === "Normal" ? 1 : 0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Health Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Health Status Distribution</CardTitle>
            <CardDescription>
              Breakdown of normal vs abnormal test results
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                normal: { label: "Normal Results", color: "#22c55e" },
                abnormal: { label: "Abnormal Results", color: "#ef4444" },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Pie
                    data={healthStatusDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {healthStatusDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
