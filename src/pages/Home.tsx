import { Box, Button, Stack, Typography } from "@mui/material";
import WorkoutAddButton from "../components/workout/WorkoutAddButton";
import WorkoutPerformTable from "../components/workout/WorkoutPerformTable";
import PaginationComm from "../components/PaginationComm";
import { useState, useEffect } from "react";
import Search from "../components/Search";

export default function Home() {
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    page: number
  ) => {
    console.log(page);
    setPageNumber(page);
  };

  const handleChangeSearch = (
    _event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSearch(_event.target.value);
  };

  useEffect(() => {
    console.log("pageNumber = " + pageNumber);
  }, [pageNumber]);

  return (
    <>
      <Stack direction={"column"} margin={"20px"} height={"100%"} gap={2} alignItems={'center'}>
        <Stack
          direction="row"
          justifyContent={"space-between"}
          width={'100%'}
          // padding={"15px"}
        >
          <Stack direction="row" spacing={1}>
            <WorkoutAddButton></WorkoutAddButton>
            <Button variant="outlined">LOAD</Button>
          </Stack>
          <Search
            searchValue={search}
            handleChangeSearch={handleChangeSearch}
          ></Search>
        </Stack>
        {/* <Box
        width={"98%"}
        sx={{
          position: "fixed",
          left: "50%",
          transform: "translate(-50%, 0)",
          top: "140px",
          bottom: "10%",
          overflow: "auto",
        }}
      > */}
        <WorkoutPerformTable></WorkoutPerformTable>
        {/* </Box> */}
        <PaginationComm handleOnChange={handlePageChange} />
      </Stack>
    </>
  );
}
