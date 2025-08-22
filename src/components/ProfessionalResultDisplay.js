import React from "react";
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Button,
} from "@mui/material";
import jsPDF from "jspdf";

export default function ProfessionalResultDisplay({ result }) {
  if (!result) {
    return (
      <Box textAlign="center" mt={6}>
        <Typography>No result data available.</Typography>
      </Box>
    );
  }

  const downloadPDF = () => {
    if (!result) return;

    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const lineHeight = 7;
    const usableWidth = pageWidth - margin * 2;
    let y = margin + 15;

    // === HEADER with colored banner ===
    doc.setFillColor(40, 116, 166);
    doc.rect(0, 0, pageWidth, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text(result.eventName || "Event Result", pageWidth / 2, 20, {
      align: "center",
    });

    // Publication info below header
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0);
    doc.text(
      `Published: ${new Date(result.publishedAt).toLocaleDateString()}`,
      margin,
      y
    );
    y += lineHeight;
    doc.text(`Total Applicants: ${result.totalApplicants}`, margin, y);
    y += lineHeight + 5;

    // Notes section with border
    if (result.notes) {
      doc.setDrawColor(40, 116, 166);
      doc.setLineWidth(0.8);
      const notesHeight =
        doc.splitTextToSize(result.notes, usableWidth).length * lineHeight + 6;

      // Draw left border line for notes
      doc.line(margin - 2, y - 4, margin - 2, y + notesHeight - lineHeight);

      // Notes title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(40, 116, 166);
      doc.text("Notes:", margin, y);

      y += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      doc.setTextColor(0);
      const notesLines = doc.splitTextToSize(result.notes, usableWidth);
      doc.text(notesLines, margin, y);
      y += notesLines.length * lineHeight + 8;
    }

    // Separator line
    doc.setDrawColor(40, 116, 166);
    doc.setLineWidth(1);
    doc.line(margin, y, pageWidth - margin, y);
    y += 10;

    // === Table Headers ===
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setFillColor(230, 245, 255);
    const colWidths = [10, 70, 40, 30, 35];
    const headers = ["#", "Startup Name", "Sector", "State", "Tag"];

    // Draw header background
    doc.rect(
      margin,
      y - lineHeight + 3,
      colWidths.reduce((a, b) => a + b, 0),
      lineHeight,
      "F"
    );

    let x = margin;
    headers.forEach((header, i) => {
      doc.setTextColor(40, 116, 166);
      doc.text(header, x + 2, y);
      x += colWidths[i];
    });

    y += lineHeight;

    // Draw table rows
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    result.selectedStartups.forEach((startup, i) => {
      if (y + lineHeight > pageHeight - margin) {
        doc.addPage();
        y = margin + 20;

        // Repeat table header on new page
        doc.setFont("helvetica", "bold");
        doc.setFillColor(230, 245, 255);
        doc.rect(
          margin,
          y - lineHeight + 3,
          colWidths.reduce((a, b) => a + b, 0),
          lineHeight,
          "F"
        );

        x = margin;
        headers.forEach((header, idx) => {
          doc.setTextColor(40, 116, 166);
          doc.text(header, x + 2, y);
          x += colWidths[idx];
        });
        y += lineHeight;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(0);
        doc.setFontSize(12);
      }

      // Zebra stripes
      if (i % 2 === 0) {
        doc.setFillColor(245, 245, 245);
        doc.rect(
          margin,
          y - lineHeight + 3,
          colWidths.reduce((a, b) => a + b, 0),
          lineHeight,
          "F"
        );
      }

      x = margin;
      doc.setTextColor(0);
      doc.text(`${i + 1}`, x + 2, y);
      x += colWidths[0];

      let name = startup.startupName || "N/A";
      if (name.length > 30) name = name.substring(0, 27) + "...";
      doc.text(name, x + 2, y);
      x += colWidths[1];

      let sector = startup.sector || "N/A";
      if (sector.length > 20) sector = sector.substring(0, 17) + "...";
      doc.text(sector, x + 2, y);
      x += colWidths[2];

      doc.text(startup.state || "N/A", x + 2, y);
      x += colWidths[3];

      // Color-coded tag with background box
      const tag = result.tags ? result.tags[startup._id] : "";
      let tagColor = "#000000";
      let tagBgColor = "#e0e0e0";
      if (tag === "Winner") {
        tagColor = "#177ddc";
        tagBgColor = "#e6f7ff";
      } else if (tag === "Runner-Up") {
        tagColor = "#52c41a";
        tagBgColor = "#f6ffed";
      } else if (tag === "Honorable Mention") {
        tagColor = "#faad14";
        tagBgColor = "#fff7e6";
      }

      // Draw tag background
      const tagWidth = doc.getTextWidth(tag || "N/A") + 6;
      doc.setFillColor(...hexToRgb(tagBgColor));
      doc.roundedRect(
        x + 2,
        y - lineHeight + 5,
        tagWidth,
        lineHeight - 4,
        2,
        2,
        "F"
      );

      // Draw tag text
      doc.setTextColor(tagColor);
      doc.text(tag || "N/A", x + 5, y);
      doc.setTextColor(0);

      y += lineHeight;
    });

    y += 12;

    // === Startup Details Section ===
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(40, 116, 166);
    doc.text("Startup Details", margin, y);
    y += lineHeight + 2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(0);

    for (const startup of result.selectedStartups) {
      if (y + 50 > pageHeight - margin) {
        doc.addPage();
        y = margin + 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text(startup.startupName || "N/A", margin, y);
      y += lineHeight;

      doc.setFont("helvetica", "italic");
      if (startup.founders?.length > 0) {
        startup.founders.forEach((founder) => {
          if (y + 20 > pageHeight - margin) {
            doc.addPage();
            y = margin + 20;
          }
          const founderInfo = `Founder: ${founder.name} | Email: ${founder.email} | Contact: ${founder.contactNumber}`;
          doc.text(founderInfo, margin + 6, y);
          y += lineHeight;
        });
      } else {
        doc.text("No founders info available.", margin + 6, y);
        y += lineHeight;
      }

      if (startup.submitIdea) {
        const ideaPreview =
          startup.submitIdea.length > 350
            ? startup.submitIdea.substring(0, 350) + "..."
            : startup.submitIdea;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.text(`Idea: ${ideaPreview}`, margin + 6, y);
        y += lineHeight + 5;
      }
      y += 10;
    }

    // Optional: Add page numbers footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.setTextColor(150);
      doc.text(
        `Page ${i} of ${pageCount}`,
        pageWidth - margin,
        pageHeight - 10,
        { align: "right" }
      );
    }

    doc.save(`${result.eventName || "result"}.pdf`);
  };

  // Utility to convert hex color string to rgb array for jsPDF setFillColor
  function hexToRgb(hex) {
    hex = hex.replace("#", "");
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((x) => x + x)
        .join("");
    }
    const bigint = parseInt(hex, 16);
    return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
  }

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          {result.eventName}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Published on {new Date(result.publishedAt).toLocaleDateString()}
        </Typography>
        <Typography variant="body1" gutterBottom>
          Total Applicants: <strong>{result.totalApplicants}</strong>
        </Typography>
        {result.notes && (
          <Typography variant="body2" gutterBottom sx={{ fontStyle: "italic" }}>
            Notes: {result.notes}
          </Typography>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" gutterBottom>
          Selected Startups
        </Typography>

        <List sx={{ maxHeight: 400, overflowY: "auto" }}>
          {result.selectedStartups.map((startup) => {
            const tag = result.tags ? result.tags[startup._id] : "";
            return (
              <Paper
                key={startup._id}
                variant="outlined"
                sx={{
                  p: 2,
                  mb: 2,
                  backgroundColor: tag === "Winner" ? "#e6f7ff" : "inherit",
                }}
              >
                <Typography variant="h6">
                  {startup.startupName}{" "}
                  <Box
                    component="span"
                    sx={{
                      fontWeight: "bold",
                      color:
                        tag === "Winner"
                          ? "#1890ff"
                          : tag === "Runner-Up"
                          ? "#52c41a"
                          : tag === "Honorable Mention"
                          ? "#faad14"
                          : "#888",
                      fontSize: "0.9rem",
                    }}
                  >
                    {tag}
                  </Box>
                </Typography>

                <List dense sx={{ mb: 1 }}>
                  {startup.founders?.map((founder) => (
                    <ListItem key={founder._id || founder.email} sx={{ py: 0 }}>
                      <ListItemText
                        primary={founder.name}
                        secondary={
                          <>
                            <Typography
                              component="span"
                              variant="caption"
                              color="text.secondary"
                            >
                              {founder.email} | {founder.contactNumber}
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            );
          })}
        </List>

        <Button variant="contained" onClick={downloadPDF}>
          Download PDF
        </Button>
      </Paper>
    </Box>
  );
}
