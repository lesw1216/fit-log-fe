import { Pagination } from "@mui/material";
import React from "react";

interface PaginationCommProps {
  handleOnChange: (event: React.ChangeEvent<unknown>, page: number) => void;
}

export default function PaginationComm(props: PaginationCommProps) {
  const { handleOnChange } = props;
  return (
    <>
      <Pagination
        count={100}
        shape="rounded"
        variant="outlined"
        onChange={handleOnChange}
        siblingCount={4}
        size="large"
        boundaryCount={0}
        showFirstButton
        showLastButton
        // sx={{
        //   position: "fixed",
        //   bottom: "10px",
        //   left: "50%",
        //   transform: "translate(-50%, 0)",
        //   overflowX: 'auto'
        // }}
      />
    </>
  );
}
