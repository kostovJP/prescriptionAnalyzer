// lib/types.ts

export interface PatientInfo {
  name: string | null;
  age: string | null;
  gender: string | null;
  patient_id: string | null;
  report_date: string | null;
  lab_name: string | null;
}

export interface TestResult {
  value: number | null;
  unit: string;
  reference_range: string | null;
  status: string | null;
}

export interface TestResults {
  [key: string]: TestResult;
}

export interface BloodReportData {
  patient_info: PatientInfo;
  test_results: TestResults;
  abnormal_flags: string[];
  overall_summary: string;
  confidence_level: string;
}
