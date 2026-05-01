import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";

interface Perform {
  id: number;
  name: string;
  muscle: string;
}

export default function WorkoutPerformTable() {

  function createPerformArr(
    id: number,
    name: string,
    muscle: string
  ): Perform[] {
    const arr: Perform[] = [];

    for (let i: number = 1; i <= 10; i++) {
      id = i;
      name = name.concat(i.toString());

      arr.push({
        id,
        name,
        muscle,
      });
    }

    return arr;
  }

  const performs: Perform[] = createPerformArr(1, "벤치프레스", "가슴");

  const performList = performs.map((perform) => {
    return (
      <TableRow key={perform.id}>
        <TableCell component="th" scope="row">
          {perform.name}
        </TableCell>
        <TableCell>{perform.muscle}</TableCell>
      </TableRow>
    );
  });

  return (
    <>
      {/* <Paper elevation={5}
        sx={{
          position: "fixed",
          left: "50%",
          transform: "translate(-50%, 0)",
          top: "140px",
          bottom: "8%",
          overflow: "auto",
          width: "98%"
        }}> */}
        <TableContainer sx={{
        }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>운동 이름</TableCell>
                <TableCell>부위</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>{performList}</TableBody>
          </Table>
        </TableContainer>
      {/* </Paper> */}
    </>
  );
}
