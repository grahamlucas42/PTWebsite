import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import Box from "@mui/material/Box";
import { useState } from "react";
import Typography from "@mui/material/Typography";

function createData(
  Packages: string,
  YMCAMemberPrice: string,
  YMCAMemberPricePerSession: string,
  NonYMCAMemberPrice: string,
  NonYMCAMemberPricePerSession: string,
) {
  return {
    Packages,
    YMCAMemberPrice,
    YMCAMemberPricePerSession,
    NonYMCAMemberPrice,
    NonYMCAMemberPricePerSession,
  };
}

const rows = [
  createData(
    "Monthly 1 session a week",
    "$230",
    "$" + (230 / 4).toString(),
    "$290",
    "$" + (290 / 4).toString(),
  ),
  createData(
    "Monthly 2 session a week",
    "$425",
    "$" + (425 / 8).toFixed(2).toString(),
    "$545",
    "$" + (545 / 8).toFixed(2).toString(),
  ),
  createData(
    "Monthly 3 session a week",
    "$575",
    "$" + (575 / 12).toFixed(2).toString(),
    "$755",
    "$" + (755 / 12).toFixed(2).toString(),
  ),
  createData("1 Session", "$75", "$75", "$90", "$90"),
  createData(
    "4 Session",
    "$280",
    "$" + (280 / 4).toString(),
    "$340",
    "$" + (340 / 4).toString(),
  ),
];

export default function PriceTable() {
  const [isMember, setIsMember] = useState(true);

  return (
    <Box>
      {" "}
      <Typography
        sx={{ color: "white", fontFamily: "Bebas Neue" }}
        variant='h6'
      >
        Pay monthly to save, pick the package that best fits your needs:
      </Typography>
      <TableContainer
        sx={{
          minWidth: 750,
          maxWidth: 750,
          margin: "24px auto",
          background: "rgba(255, 255, 255, 0.2)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
        }}
        component={Paper}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            p: 1,
          }}
        >
          <FormControlLabel
            sx={{ color: "white" }}
            control={
              <Switch
                sx={{
                  // Unchecked Thumb (Circle)
                  "& .MuiSwitch-thumb": {
                    backgroundColor: "#9e9e9e",
                  },
                  // Unchecked Track (Background bar)
                  //   "& .MuiSwitch-track": {
                  //     backgroundColor: "#e0e0e0",
                  //     opacity: 1,
                  //   },
                  // Checked State Styles
                  "& .MuiSwitch-switchBase.Mui-checked .MuiSwitch-thumb": {
                    backgroundColor: "#f08b3e", // Checked circle color
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#ff4823", // Checked bar color
                    opacity: 1, // Prevents track from being semi-transparent
                  },
                }}
                checked={isMember}
                onChange={(e) => setIsMember(e.target.checked)}
              />
            }
            label={isMember ? "YMCA Member" : "Non-YMCA Member"}
          />
        </Box>
        <Table aria-label='simple table'>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "white" }}>Packages</TableCell>
              <TableCell sx={{ color: "white" }} align='right'>
                {isMember ? "YMCA Member Price" : "Non-YMCA Member Price"}
              </TableCell>
              <TableCell sx={{ color: "white" }} align='right'>
                {isMember
                  ? "YMCA Member Price Per Session"
                  : "Non-YMCA Member Price Per Session"}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.Packages}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component='th' scope='row' sx={{ color: "white" }}>
                  {row.Packages}
                </TableCell>
                <TableCell sx={{ color: "white" }} align='right'>
                  {isMember ? row.YMCAMemberPrice : row.NonYMCAMemberPrice}
                </TableCell>
                <TableCell sx={{ color: "white" }} align='right'>
                  {isMember
                    ? row.YMCAMemberPricePerSession
                    : row.NonYMCAMemberPricePerSession}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
