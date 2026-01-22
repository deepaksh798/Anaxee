"use client";

import { getRecords } from "@/network/Api";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { removeToken } from "@/utils/cookies";
import { useRouter } from "next/navigation";

export default function Home() {
  const [records, setRecords] = useState([]);
  const router = useRouter();
  const handleApiCall = async () => {
    try {
      const response = await getRecords();
      const { data } = response;
      setRecords(data);
    } catch (error) {
      console.error("Error fetching records:", error);
    }
  };

  const handleLogout = () => {
    removeToken();
    router.push("/login");
  };

  useEffect(() => {
    handleApiCall();
  }, []);

  return (
    <div>
      <div>
        <h1>Welcome to My App</h1>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Created At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record: any) => (
              <TableRow key={record.id}>
                <TableCell>{record.id}</TableCell>
                <TableCell>{record.name}</TableCell>
                <TableCell>{record.created_At}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}
