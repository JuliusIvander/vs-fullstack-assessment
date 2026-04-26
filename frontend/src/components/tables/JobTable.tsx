"use client";

import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../ui/table";
import Pagination from "./Pagination";
import Badge from "../ui/badge/Badge";
import { JOB_STATUS_LABEL, WORKING_ARRANGEMENT_LABEL } from "@/constants/label";
import Button from "../ui/button/Button";
import { useRouter } from "next/navigation";
import { thousandSeparator } from "@/helpers/common";
import { Modal } from "../ui/modal";
import { useModal } from "@/hooks/useModal";
import Form from "../form/Form";
import Label from "../form/Label";
import Select from "../form/Select";
import { ChevronDownIcon } from "@/icons";

interface Job {
  id: string;
  caseName: string;
  status: string;
  arrangementType: string;
  reporter?: string | null;
  editor?: string | null;
  location: string;
  locationId: string;
  reporterPayment: number;
  editorPayment: number;
  netEarnings: number;
}

export default function JobTable() {
    const router = useRouter();
    const { isOpen, openModal, closeModal } = useModal();
    const [loading, setLoading] = useState(false);
    const [selectedData, setSelectedData] = useState<Job|null>(null);
    const [assingee, setAssignee] = useState("");
    const [assingeeOption, setAssingeeOption] = useState([]);

    const [datas, setDatas] = useState<Job[]>([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);

    function handlePageChange(newPage: number) {
      if (newPage < 1 || newPage > totalPages) return;
      setPage(newPage);
    }

    function handleAssingeeChange(value: string) {
      setAssignee(value);
    }

    function handleOpenModal(data: Job) {
      setSelectedData(data);
      openModal();
    }

    function handleCloseModal() {
      setAssignee("");
      closeModal();
    }

    async function fetchJobs() {
      try {
          const res = await fetch(`/api/job/list?page=${page}&limit=${limit}`);
          
          if (!res.ok) return;

          const data = await res.json();
          setDatas(data.data.datas);
          setTotalPages(data.data.pages);
      } catch (err) {
          console.error(err);
      }
    }

    async function handleAssignJob() {
      setLoading(true);

      try {
        const res = await fetch("/api/job/assign", {
          method: "POST",
          body: JSON.stringify({
            id: selectedData?.id,
            assingee: assingee,
            type: selectedData?.status == 'NEW' ? 'REPORTER' : 'EDITOR',
          }),
        });

        if (!res.ok) {
          throw new Error("Failed When Assigning a Job");
        }

        fetchJobs();
        handleCloseModal();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    useEffect(() => {
      fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, limit]);

    useEffect(() => {
      async function fetchUser() {
        try {
          const role = selectedData?.status == 'NEW' ? 'REPORTER' : 'EDITOR';

          const res = await fetch(`/api/user?role=${role}&location=${selectedData?.locationId}&job-type=${selectedData?.arrangementType}`);

          if (!res.ok) return;

          const data = await res.json();
          setAssingeeOption(data.data)
        } catch {
          setAssingeeOption([]);
        }
      }

      fetchUser();
    }, [selectedData]);

    return (
      <>
      <div className="w-full flex justify-end m-0">
        <Button className="mb-4 w-35" size="sm" onClick={() => router.push('/dashboard/job/add')}>Add Job</Button>
      </div>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-[1102px]">
            <Table>
              <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                <TableRow>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Name
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Arrangement Type
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Status
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Location
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Reporter In Charge
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Editor In Charge
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Payment
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Earnings
                    </TableCell>
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-center text-theme-xs dark:text-gray-400"
                  >
                    Action
                  </TableCell>
                </TableRow>
              </TableHeader>

              <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                {datas.map((data) => (
                  <TableRow key={data.id}>
                    <TableCell className="px-5 py-4 sm:px-6 text-start">
                      {data.caseName}
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6 text-center">
                      <Badge variant="light" color={WORKING_ARRANGEMENT_LABEL[data.arrangementType as keyof typeof WORKING_ARRANGEMENT_LABEL]}>
                        {data.arrangementType}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6 text-center">
                      <Badge variant="light" color={JOB_STATUS_LABEL[data.status as keyof typeof JOB_STATUS_LABEL]}>
                        {data.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6 text-center">
                      {data.location}
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6 text-center">
                      {data.reporter || '-'}
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6 text-center">
                      {data.editor || '-'}
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6 text-center">
                      {thousandSeparator(data.editorPayment + data.reporterPayment)}
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6 text-center">
                      {thousandSeparator(data.netEarnings)}
                    </TableCell>
                    <TableCell className="px-5 py-4 sm:px-6">
                      <Button size="sm" disabled={!['NEW', 'TRANSCRIBED'].includes(data.status)} onClick={() => handleOpenModal(data)}>Assign</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="my-4 mr-4 flex justify-end">
              <Pagination 
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>
      <Modal
        isOpen={isOpen}
        onClose={handleCloseModal}
        className="max-w-[584px] p-5 lg:p-10"
      >
        <Form onSubmit={handleAssignJob} className="w-full">
          <h4 className="mb-6 text-lg font-medium text-gray-800 dark:text-white/90">
            {`Assign ${selectedData?.caseName}`}
          </h4>
          <div>
            <Label>{selectedData?.status == 'NEW' ? "Reporter" : "Editor"}</Label>
            <div className="relative">
                <Select 
                    options={assingeeOption}
                    placeholder={`Select ${selectedData?.status == 'NEW' ? "Reporter" : "Editor"}`}
                    onChange={handleAssingeeChange}
                    className="dark:bg-dark-900"
                    defaultValue={assingee} 
                />
                <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
                    <ChevronDownIcon />
                </span>
            </div>
            <div>
              <Button className="w-full my-8" size="sm" disabled={loading || !assingee}>
                {loading ? "Loading..." : "Submit"}
              </Button>
            </div>
          </div>
        </Form>
      </Modal>
      </>
    )
}