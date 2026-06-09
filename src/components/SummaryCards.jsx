import {
  Grid,
  Card,
  CardContent,
  Typography
} from "@mui/material";

export default function SummaryCards({ results }) {

  const total = results.length;

  const security =
    results.filter(
      r => r.vendor !== "Unknown"
    ).length;

  const sophos =
    results.filter(
      r => r.vendor === "Sophos"
    ).length;

  const unknown =
    results.filter(
      r => r.vendor === "Unknown"
    ).length;

  const cards = [

    {
      title: "Total Drivers",
      value: total
    },

    {
      title: "Security Drivers",
      value: security
    },

    {
      title: "Sophos Drivers",
      value: sophos
    },

    {
      title: "Unknown Drivers",
      value: unknown
    }

  ];

  return (

    <Grid container spacing={2}>

      {
        cards.map(card => (

          <Grid
            item
            xs={12}
            md={3}
            key={card.title}
          >

            <Card>

              <CardContent>

                <Typography variant="h4">

                  {card.value}

                </Typography>

                <Typography>

                  {card.title}

                </Typography>

              </CardContent>

            </Card>

          </Grid>

        ))
      }

    </Grid>

  );
}