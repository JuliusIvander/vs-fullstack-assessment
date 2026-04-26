import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import JobTable from "@/components/tables/JobTable";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jobs",
  description: "List of jobs",
};

export default function JobList() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Job List" />
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <JobTable />
      </div>
    </div>
  );
}
