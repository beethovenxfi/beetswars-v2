import type { NextPage } from "next";
import { useSession } from "next-auth/react";
import {
  Text,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Card,
  HStack,
  VStack,
  Progress,
  Button,
  Select,
} from "@chakra-ui/react";
import { trpc } from "utils/trpc";
import { useEffect, useState } from "react";
import { keepPreviousData } from "@tanstack/react-query";
import Router from "next/router";
import AdminNav from "components/AdminNav";

const CronLogs: NextPage = () => {
  const { data: session, status } = useSession();
  useEffect(() => {
    if (!session) Router.push("/admin");
  });

  const [page, setPage] = useState(1);
  const [jobName, setJobName] = useState("");
  const { data, isError, isFetching } = trpc.cronlogs.list.useQuery(
    { page, jobName: jobName || undefined },
    { enabled: !!session, placeholderData: keepPreviousData }
  );

  if (session && status === "authenticated") {
    if (isError)
      return (
        <>
          <AdminNav />
          <Text m={6}>Could not load cron logs</Text>
        </>
      );
    if (!data)
      return (
        <>
          <AdminNav />
          <Progress size="xs" isIndeterminate />
        </>
      );
    return (
      <VStack maxW={800} mx="auto" align="center" justifyContent="center">
        <AdminNav />
        <Card m={6} p={6}>
          <HStack justify="space-between" mb={4} spacing={4}>
            <Select
              aria-label="Filter by job"
              size="sm"
              maxW="220px"
              value={jobName}
              onChange={e => {
                setJobName(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All jobs</option>
              {data.jobNames.map(name => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </Select>
            <Button
              size="sm"
              onClick={() => setPage(page - 1)}
              isDisabled={page <= 1 || isFetching}
            >
              Newer
            </Button>
            <Text whiteSpace="nowrap">
              Page {page} of {data.pageCount}
            </Text>
            <Button
              size="sm"
              onClick={() => setPage(page + 1)}
              isDisabled={page >= data.pageCount || isFetching}
            >
              Older
            </Button>
          </HStack>
          <Table variant="striped" colorScheme="teal" size="sm">
            <Thead>
              <Tr>
                <Th>Job Name</Th>
                <Th>Date-Time</Th>
                <Th>Timestamp</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.entries.map((entry, index) => (
                <Tr key={index}>
                  <Td>{entry.jobName}</Td>
                  <Td>{entry.dateReadable}</Td>
                  <Td>{entry.timestamp}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Card>
      </VStack>
    );
  }
  return (
    <VStack>
      <HStack>
        <Text>Not signed in</Text>
      </HStack>
    </VStack>
  );
};

export default CronLogs;
