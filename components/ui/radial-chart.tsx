"use client";

import { RadialBar, RadialBarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Default data for the radial chart - this will be overridden by props in the dashboard
const chartData = [
  { category: "RBC", value: 85, fill: "var(--color-RBC)" },
  { category: "WBC", value: 70, fill: "var(--color-WBC)" },
  { category: "Platelets", value: 90, fill: "var(--color-Platelets)" },
  { category: "Hemoglobin", value: 65, fill: "var(--color-Hemoglobin)" },
  { category: "Glucose", value: 45, fill: "var(--color-Glucose)" },
];

const chartConfig = {
  value: {
    label: "Value",
  },
  RBC: {
    label: "RBC Count",
    color: "var(--chart-1)",
  },
  WBC: {
    label: "WBC Count",
    color: "var(--chart-2)",
  },
  Platelets: {
    label: "Platelets",
    color: "var(--chart-3)",
  },
  Hemoglobin: {
    label: "Hemoglobin",
    color: "var(--chart-4)",
  },
  Glucose: {
    label: "Glucose",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

export function DefaultRadialChart({ data = chartData, config = chartConfig }) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Medical Test Distribution</CardTitle>
        <CardDescription>Blood test categories</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={config}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadialBarChart
            data={data}
            innerRadius={30}
            outerRadius={110}
            startAngle={180}
            endAngle={0}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="category" />}
            />
            <RadialBar
              cornerRadius={10}
              dataKey="value"
              background
              className="drop-shadow-lg"
            />
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
