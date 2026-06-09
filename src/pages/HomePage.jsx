import {
  Box,
  Paper,
  Typography,
  Button,
  Grid
} from "@mui/material";

import {
  Link
} from "react-router-dom";

export default function HomePage() {

  const links = [

    {
      title: "Sophos KBA",
      url: "https://support.sophos.com"
    },

    {
      title: "Sophos Docs Search",
      url: "https://docs.sophos.com/central/customer/help/en-us/search/index.html"
    },

    {
      title: "Sophos Community",
      url: "https://community.sophos.com"
    },

    {
      title: "Sophos Central",
      url: "https://central.sophos.com"
    }

  ];

  return (

    <Box sx={{ p: 4 }}>

      <Paper
        sx={{
          p: 5,
          borderRadius: 4,
          mb: 4
        }}
      >

        <Typography
          variant="h3"
          fontWeight={700}
        >

          Welcome to Log Buddy

        </Typography>

        <Typography
          sx={{
            mt: 2,
            mb: 4,
            color: "#64748b"
          }}
        >

          Your internal toolkit for
          analyzing FLTMC output
          and system information.

        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2
          }}
        >

          <Button
            variant="contained"
            component={Link}
            to="/fltmc"
          >
            Open FLTMC Analyzer
          </Button>

          <Button
            variant="outlined"
            component={Link}
            to="/system"
          >
            Open System Analyzer
          </Button>

        </Box>

      </Paper>

      <Typography
        variant="h5"
        sx={{ mb: 2 }}
      >

        Sophos Resources

      </Typography>

      <Grid
        container
        spacing={2}
      >

        {links.map(link => (

          <Grid
            item
            xs={12}
            md={3}
            key={link.title}
          >

            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                textAlign: "center",
                height: "100%"
              }}
            >

              <Typography
                fontWeight={600}
              >

                {link.title}

              </Typography>

              <Button
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ mt: 2 }}
              >

                Open

              </Button>

            </Paper>

          </Grid>

        ))}

      </Grid>

      <Typography
        variant="h5"
        sx={{
          mt: 5,
          mb: 2
        }}
      >

        Quick Tools

      </Typography>

      <Grid
        container
        spacing={2}
      >

        <Grid
          item
          xs={12}
          md={6}
        >

          <Paper
            sx={{
              p: 4,
              borderRadius: 3
            }}
          >

            <Typography
              variant="h6"
            >

              FLTMC Analyzer

            </Typography>

            <Typography>

              Detect security
              products from
              FLTMC output.

            </Typography>

          </Paper>

        </Grid>

        <Grid
          item
          xs={12}
          md={6}
        >

          <Paper
            sx={{
              p: 4,
              borderRadius: 3
            }}
          >

            <Typography
              variant="h6"
            >

              System Analyzer

            </Typography>

            <Typography>

              Quickly extract important
              system details including
              hostname, OS version,
              BIOS information,
              hardware model and
              troubleshooting data.

            </Typography>

          </Paper>

        </Grid>

      </Grid>

    </Box>

  );

}