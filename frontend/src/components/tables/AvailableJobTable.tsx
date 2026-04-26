"use client";

import { useModal } from "@/hooks/useModal";
import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../ui/table";
import Pagination from "./Pagination";
import Badge from "../ui/badge/Badge";
import { JOB_STATUS_LABEL, WORKING_ARRANGEMENT_LABEL } from "@/constants/label";
import { thousandSeparator } from "@/helpers/common";
import Button from "../ui/button/Button";
import { Modal } from "../ui/modal";

interface Job {
    id: string;
    caseName: string;
    status: string;
    arrangementType: string;
    location: string;
    earnings: number;
}

export default function AvailableJobTable() {
    const { isOpen, openModal, closeModal } = useModal();
    const [loading, setLoading] = useState(false);

    const [id, setId] = useState("");
    const [datas, setDatas] = useState<Job[]>([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    
    function handlePageChange(newPage: number) {
        if (newPage < 1 || newPage > totalPages) return;
        setPage(newPage);
    }

    function handleOpenModal(data: Job) {
      setId(data.id);
      openModal();
    }

    function handleCloseModal() {
      setId("");
      closeModal();
    }

    async function fetchJobs() {
      try {
          const res = await fetch(`/api/job/available?page=${page}&limit=${limit}`);
          
          if (!res.ok) return;

          const data = await res.json();
          setDatas(data.data.datas);
          setTotalPages(data.data.pages);
      } catch (err) {
          console.error(err);
      }
    }

    async function handleFinishJob() {
        setLoading(true);
        try {
            const res = await fetch("/api/job/resolve", {
            method: "POST",
                body: JSON.stringify({ id: id }),
            });

            if (!res.ok) {
            throw new Error("Failed When Assigning a Job");
            }

            fetchJobs();
            handleCloseModal();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, limit]);

    return (
        <>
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
                        {thousandSeparator(data.earnings)}
                      </TableCell>
                      <TableCell className="px-5 py-4 sm:px-6 text-center">
                        <Button size="sm" disabled={!['ASSIGNED', 'REVIEWED'].includes(data.status)} onClick={() => handleOpenModal(data)}>Resolve</Button>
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
          <div className="text-center">
            <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90 sm:text-title-sm">
                Do you want to resolve the job?
            </h4>

            <div className="flex items-center justify-center w-full gap-3 mt-8">
                <Button size="sm" className="w-full" variant="outline" onClick={closeModal} disabled={loading}>
                  No
                </Button>
                <Button size="sm" className="w-full" onClick={handleFinishJob} disabled={loading}>
                  Yes
                </Button>
            </div>
          </div>
        </Modal>
        </>
    )
}