import { useState } from "react";

import {
  Container,
  Typography,
  IconButton
} from "@mui/material";

import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import FileUpload from "../components/FileUpload";
import SummaryCards from "../components/SummaryCards";
import ResultsTable from "../components/ResultsTable";
import DetectionGuide from "../components/DetectionGuide";

import { parseFltmc } from "../utils/parser";
import { analyzeDriver } from "../utils/analyzer";

export default function FltmcPage() {

  const [results, setResults] =
    useState([]);

  const [darkMode, setDarkMode] =
    useState(true);

  const processFile = (content) => {

    setResults([]);

    const parsed =
      parseFltmc(content);

    const analyzed =
      parsed.map(driver =>
        analyzeDriver(driver)
      );

    setResults(analyzed);

  };

  return (

    <div
      className={
        darkMode
          ? "app dark"
          : "app light"
      }
    >

      <Container
        maxWidth="xl"
        sx={{ pt: 4 }}
      >

        <div className="header">

          <div className="header-text">

            <Typography variant="h3">

              FLTMC Security Driver Analyzer

            </Typography>

            <Typography>

              Analyze Windows filter drivers
              and identify security products

            </Typography>

          </div>

          <IconButton
            color="primary"
            onClick={() =>
              setDarkMode(
                !darkMode
              )
            }
          >

            {
              darkMode
                ? <LightModeIcon />
                : <DarkModeIcon />
            }

          </IconButton>

        </div>

        <div className="upload-section">

          <FileUpload
            onUpload={
              processFile
            }
          />

        </div>

        <div className="summary-section">

          <SummaryCards
            results={results}
          />

        </div>

        <ResultsTable
          results={results}
        />

        <div className="guide-section">

          <DetectionGuide />

        </div>

      </Container>

    </div>

  );

}