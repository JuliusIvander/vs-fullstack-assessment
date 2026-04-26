import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import AddJobForm from "@/components/form/job/JobForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Job",
  description: "Adding New Job",
};

export default function BlankPage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Add Job" />
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <AddJobForm />
      </div>
    </div>
  );
}
