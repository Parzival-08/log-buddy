import { useState } from "react";

import {
  Paper,
  Typography,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  Box
} from "@mui/material";

import ComputerIcon from "@mui/icons-material/Computer";
import MemoryIcon from "@mui/icons-material/Memory";
import SecurityIcon from "@mui/icons-material/Security";
import StorageIcon from "@mui/icons-material/Storage";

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

    <Box sx={{ p: 4 }}>

      <Typography
        variant="h3"
        fontWeight={700}
        gutterBottom
      >
        System Analyzer
      </Typography>

      <Typography
        sx={{
          color: "#64748b",
          mb: 4
        }}
      >
        Extract key system information from
        systeminfo logs, including hostname,
        operating system, BIOS details,
        memory information and security settings.
      </Typography>

      <Grid 
      container
      spacing={3}
      alignItems="stretch">

        {/* LEFT SIDE */}

        <Grid item xs={12} md={7}>

          <Paper
            sx={{
              p: 3,
              borderRadius: 4,
              height: "100%"
            }}
          >

            <Typography
              variant="h6"
              gutterBottom
            >
              Input
            </Typography>

            <TextField
              multiline
              rows={18}
              fullWidth
              label="Paste systeminfo.txt"
              value={text}
              onChange={(e) =>
                setText(
                  e.target.value
                )
              }
               sx={{
               "& .MuiOutlinedInput-root": {
               borderRadius: 3
               }
                 }}
            />

            <Button
              variant="contained"
              size="large"
              sx={{
                mt: 2
              }}
              onClick={handleAnalyze}
            >
              Analyze
            </Button>

          </Paper>

        </Grid>

        {/* RIGHT SIDE */}

        <Grid item xs={12} md={5}>

          <Paper
            sx={{
              p: 3,
              borderRadius: 4,
              height: "100%",
              minHeight: 450
            }}
          >

            <Typography
              variant="h6"
              gutterBottom
            >
              Extracted Information
            </Typography>

            {!result && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: 500,
                  textAlign: "center",
                  color: "#64748b"
                }}
>

              <Typography
                color="text.secondary"
              >
                Paste a systeminfo file and
                click Analyze.
              </Typography>
              </Box>

            )}

            {result && (

              <Grid
                container
                spacing={2}
                sx={{
                maxHeight: 550,
                overflowY: "auto",
                pr: 1
                 }}
              >

                <Grid item xs={12} md={6}>

                  <Card
                sx={{
                   height: "100%",
                    borderRadius: 3,
                   boxShadow:
                     "0 2px 12px rgba(0,0,0,0.08)"
                      }}
                    >

                    <CardContent>

                      <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >

                        <ComputerIcon
                          color="primary"
                        />

                        <Typography>
                          Hostname
                        </Typography>

                      </Box>

                      <Typography
                        variant="h6"
                      >
                        {result.hostname}
                      </Typography>

                    </CardContent>

                  </Card>

                </Grid>

                <Grid item xs={12} md={6}>

                  <Card
                      sx={{
                        height: "100%",
                       borderRadius: 3,
                        boxShadow:
                         "0 2px 12px rgba(0,0,0,0.08)"
                     }}
                    >

                    <CardContent>

                      <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >

                        <ComputerIcon
                          color="primary"
                        />

                        <Typography>
                          Operating System
                        </Typography>

                      </Box>

                      <Typography
                        variant="h6"
                      >
                        {result.osName}
                      </Typography>

                    </CardContent>

                  </Card>

                </Grid>

                <Grid item xs={12} md={6}>

                  <Card
                   sx={{
                      height: "100%",
                     borderRadius: 3,
                     boxShadow:
                        "0 2px 12px rgba(0,0,0,0.08)"
                   }}
                  >

                    <CardContent>

                      <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >

                        <MemoryIcon
                          color="success"
                        />

                        <Typography>
                          Available RAM
                        </Typography>

                      </Box>

                      <Typography
                        variant="h6"
                      >
                        {result.availableMemory}
                      </Typography>

                    </CardContent>

                  </Card>

                </Grid>

                <Grid item xs={12} md={6}>

                  <Card
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    boxShadow:
                      "0 2px 12px rgba(0,0,0,0.08)"
                 }}
                  >

                    <CardContent>

                      <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >

                        <StorageIcon
                          color="warning"
                        />

                        <Typography>
                          BIOS Version
                        </Typography>

                      </Box>

                      <Typography
                        variant="h6"
                      >
                        {result.biosVersion}
                      </Typography>

                    </CardContent>

                  </Card>

                </Grid>

                <Grid item xs={12} md={6}>

                  <Card
               sx={{
              height: "100%",
              borderRadius: 3,
              boxShadow:
            "0 2px 12px rgba(0,0,0,0.08)"
             }}
              >

                    <CardContent>

                      <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >

                        <SecurityIcon
                          color="error"
                        />

                        <Typography>
                          Manufacturer
                        </Typography>

                      </Box>

                      <Typography
                        variant="h6"
                      >
                        {result.manufacturer}
                      </Typography>

                    </CardContent>

                  </Card>

                </Grid>

                <Grid item xs={12} md={6}>

                  <Card
                    sx={{
                     height: "100%",
                      borderRadius: 3,
                      boxShadow:
                        "0 2px 12px rgba(0,0,0,0.08)"
                    }}
                    >

                    <CardContent>

                      <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >

                        <ComputerIcon
                          color="secondary"
                        />

                        <Typography>
                          Device Model
                        </Typography>

                      </Box>

                      <Typography
                        variant="h6"
                      >
                        {result.model}
                      </Typography>

                    </CardContent>

                  </Card>

                </Grid>

              </Grid>

            )}

          </Paper>

        </Grid>

      </Grid>

    </Box>

  );

}