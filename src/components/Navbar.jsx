import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from "@mui/material";

import {
  Link
} from "react-router-dom";

export default function Navbar() {

  return (

    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "#ffffff",
        color: "#0f172a",
        borderBottom:
          "1px solid #e2e8f0"
      }}
    >

      <Toolbar>

        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            fontWeight: 700
          }}
        >

          Log Buddy

        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2
          }}
        >

          <Button
            component={Link}
            to="/"
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/fltmc"
          >
            FLTMC Analyzer
          </Button>

          <Button
            component={Link}
            to="/system"
          >
            System Analyzer
          </Button>

        </Box>

      </Toolbar>

    </AppBar>

  );

}