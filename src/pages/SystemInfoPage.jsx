import { useState } from "react";

import {
  Paper,
  Typography,
  Button,
  TextField,
  Grid,
  Card,
  CardContent
} from "@mui/material";

import {
  parseSystemInfo
} from "../utils/systemParser";

export default function SystemInfoPage() {

  const [text, setText] =
    useState("");

  const [result, setResult] =
    useState(null);

  const handleAnalyze = () => {

    const parsed =
      parseSystemInfo(text);

    setResult(parsed);

  };

  return (

    <div style={{ padding: 30 }}>

      <Typography
        variant="h4"
        gutterBottom
      >
        System Analyzer
      </Typography>

      <Paper
        sx={{
          p: 3,
          mb: 3
        }}
      >

        <TextField
          multiline
          rows={15}
          fullWidth
          label="Paste systeminfo or System.txt"
          value={text}
          onChange={(e) =>
            setText(
              e.target.value
            )
          }
        />

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={handleAnalyze}
        >
          Analyze
        </Button>

      </Paper>

      {result && (

        <Grid
          container
          spacing={2}
        >

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography>
                  Hostname
                </Typography>
                <Typography variant="h6">
                  {result.hostname}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography>
                  OS Name
                </Typography>
                <Typography variant="h6">
                  {result.osName}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography>
                  Available RAM
                </Typography>
                <Typography variant="h6">
                  {result.availableMemory}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography>
                  BIOS Version
                </Typography>
                <Typography variant="h6">
                  {result.biosVersion}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography>
                  Manufacturer
                </Typography>
                <Typography variant="h6">
                  {result.manufacturer}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography>
                  Model
                </Typography>
                <Typography variant="h6">
                  {result.model}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

        </Grid>

      )}

    </div>

  );

}