import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import AvailableJobTable from "@/components/tables/AvailableJobTable";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Jobs",
  description: "Check available job",
};

export default function MyJob() {
  return (
    <div>
      <PageBreadcrumb pageTitle="My Job" />
      <div className="space-y-6">
        <AvailableJobTable />
      </div>
    </div>
  );
}