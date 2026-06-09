import {
  Box,
  Paper,
  Typography,
  TextField,
  Button
} from "@mui/material";

export default function SystemInfoPage() {

  return (

    <Box sx={{ p: 4 }}>

      <Typography
        variant="h4"
        gutterBottom
      >

        System Analyzer

      </Typography>

      <Typography
        sx={{
          mb: 3,
          color: "#64748b"
        }}
      >

        Upload or paste a
        system information file.

      </Typography>

      <Paper
        sx={{
          p: 4,
          borderRadius: 3
        }}
      >

        <TextField
          multiline
          rows={10}
          fullWidth
          label="Paste System Information"
        />

        <Button
          variant="contained"
          sx={{ mt: 2 }}
        >

          Analyze

        </Button>

      </Paper>

    </Box>

  );

}