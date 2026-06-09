import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper
} from "@mui/material";

export default function ResultsTable({ results }) {
  return (
    <Paper sx={{ mt: 3 }}>
      <Table>

        <TableHead>
          <TableRow>
            <TableCell>Filter</TableCell>
            <TableCell>Altitude</TableCell>
            <TableCell>Vendor</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Confidence</TableCell>
            <TableCell>Method</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {results.map((row, idx) => (
            <TableRow key={idx}>
              <TableCell>{row.filterName}</TableCell>
              <TableCell>{row.altitude}</TableCell>
              <TableCell>{row.vendor}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell>{row.confidence}</TableCell>
              <TableCell>{row.detectionMethod}</TableCell>
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </Paper>
  );
}