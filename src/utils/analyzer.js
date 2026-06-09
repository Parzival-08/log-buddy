import database from "../data/database";
import altitudeRanges from "../data/altitudeRanges";

export function analyzeDriver(driver) {

  const name = driver.filterName
    .toLowerCase()
    .replace(".sys", "");

  let vendor = "Unknown";
  let category = "Unknown";
  let confidence = "Low";
  let detectionMethod = "Unknown Detection";
  let risk = "Low";
  let notes = "Driver could not be identified.";

  // Name-based matching

  for (const entry of database) {

    for (const pattern of entry.patterns) {

      if (
        name.includes(
          pattern.toLowerCase()
        )
      ) {

        vendor = entry.vendor;
        category = entry.category;

        confidence = "High";

        detectionMethod =
          "Name Match";

        risk = "High";

        notes =
          `Matched known ${entry.vendor} driver pattern.`;

        break;
      }
    }

    if (vendor !== "Unknown") {
      break;
    }
  }

  const altitude = parseInt(
    driver.altitude
  );

  // Altitude-based matching

  if (
    vendor === "Unknown" &&
    !isNaN(altitude)
  ) {

    for (const range of altitudeRanges) {

      if (
        altitude >= range.min &&
        altitude <= range.max
      ) {

        category = range.category;

        confidence = "Medium";

        detectionMethod =
          "Altitude Match";

        risk = "Medium";

        notes =
          `Altitude ${altitude} falls within ${range.category} range.`;

        break;
      }
    }
  }

  // Heuristic detection

  if (
    vendor === "Unknown"
  ) {

    const securityKeywords = [

      "protect",
      "secure",
      "guard",
      "shield",
      "defender",
      "agent",
      "sensor",
      "monitor",
      "endpoint",
      "security",
      "filter",
      "scan",
      "edr",
      "xdr",
      "av"

    ];

    const matchedKeyword =
      securityKeywords.find(
        keyword =>
          name.includes(keyword)
      );

    if (matchedKeyword) {

      category =
        "Potential Security Driver";

      confidence =
        "Low";

      detectionMethod =
        "Keyword Match";

      risk =
        "Medium";

      notes =
        `Driver contains security-related keyword: ${matchedKeyword}`;
    }
  }

  return {

    ...driver,

    vendor,

    category,

    confidence,

    detectionMethod,

    risk,

    notes

  };
}