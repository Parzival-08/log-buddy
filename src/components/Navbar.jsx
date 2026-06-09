import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from "@mui/material";

import TroubleshootIcon from "@mui/icons-material/Troubleshoot";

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
        borderBottom: "1px solid #e2e8f0"
      }}
    >

      <Toolbar
        sx={{
          minHeight: "72px"
        }}
      >

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexGrow: 1
          }}
        >

          <TroubleshootIcon
            sx={{
              color: "#2563eb",
              fontSize: 34
            }}
          />

          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.5px"
            }}
          >

            Log Buddy

          </Typography>

        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1
          }}
        >

          <Button
            component={Link}
            to="/"
            sx={{
              fontWeight: 600
            }}
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/fltmc"
            sx={{
              fontWeight: 600
            }}
          >
            FLTMC Analyzer
          </Button>

          <Button
            component={Link}
            to="/system"
            sx={{
              fontWeight: 600
            }}
          >
            System Analyzer
          </Button>

        </Box>

      </Toolbar>

    </AppBar>

  );

}