import { Paper, Typography } from "@mui/material";

export default function DetectionGuide() {
  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Typography variant="h6">
        Detection Guide
      </Typography>

      <Typography>
        Name Match = Driver matched known pattern
      </Typography>

      <Typography>
        Altitude Match = Driver matched altitude range
      </Typography>

      <Typography>
        Unknown Detection = Driver not identified
      </Typography>
    </Paper>
  );
}