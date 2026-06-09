import {
  Button,
  TextField,
  Paper,
  Stack
} from "@mui/material";

import { useState } from "react";

export default function FileUpload({
  onUpload
}) {

  const [text, setText] =
    useState("");

  const handleFile = (
    event
  ) => {

    const file =
      event.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onload = e => {

      // Clear text box

      setText("");

      onUpload(
        e.target.result
      );

      event.target.value = "";

    };

    reader.readAsText(file);

  };

  const handleAnalyzeText = () => {

    if (!text.trim()) return;

    onUpload(text);

  };

  return (

    <Paper
      sx={{
        p: 3,
        borderRadius: 3
      }}
    >

      <Stack spacing={2}>

        <Button
          variant="contained"
          component="label"
        >

          Upload FLTMC File

          <input
            hidden
            type="file"
            accept=".txt"
            onChange={handleFile}
          />

        </Button>

        <TextField
          multiline
          rows={10}
          label="Paste FLTMC Output"
          value={text}
          onChange={e =>
            setText(
              e.target.value
            )
          }
        />

        <Button
          variant="outlined"
          onClick={handleAnalyzeText}
        >

          Analyze Text

        </Button>

      </Stack>

    </Paper>

  );

}