///////////==============new animated============////////////
import {
  Box,
  Grid,
  Typography,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Fade,
  Stack,
  Divider
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Image from "next/image";
import { useRouter } from "next/router";

const StartupHighlights = () => {
  const router = useRouter();

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 6 }, backgroundColor: "#f5f5f5" }}>
      <Fade in timeout={800}>
        <Paper
          elevation={4}
          sx={{
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          }}
        >
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#2e3c50",
                  textAlign: "center",
                  mb: 3,
                }}
              >
                Startup Challenge Eligibility Criteria
              </Typography>

              <Accordion defaultExpanded>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    fontWeight: "bold",
                    "& .MuiTypography-root": {
                      fontWeight: "bold",
                    },
                    fontSize: "1.4rem", // increase this as needed
                  }}
                >
                  Guidelines
                </AccordionSummary>
                <AccordionDetails>
  <Box sx={{ p: 2 }}>
    {/* Eligibility Criteria Section */}
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h6"
        sx={{
          color: "#1976d2",
          fontWeight: 600,
          mb: 2,
          borderBottom: "2px solid #e3f2fd",
          pb: 1,
        }}
      >
        Eligibility Criteria
      </Typography>
      
      <Box component="ol" sx={{ pl: 0, m: 0 }}>
        {[
          {
            text: "Only Indian Tech Startups can apply. The startup should not be a subsidiary company of any foreign corporation.",
            hasLink: true,
          },
          {
            text: "To encourage maximum participation, the participating Startups are not required to be registered as a Start-up when applying for the Challenge. However, the Startups shortlisted for PoC Stage should have applied for registration as Indian Startup and submit the proof for the same.",
          },
          {
            text: "All members of the registering Startups should be minimum of 18 years of age and should be an Indian citizen.",
          },
         
          {
            text: "Only one member per Startup is allowed to register for the challenge.",
          },
          {
            text: "Members of the Startups should be mutually exclusive, i.e. a member cannot be part of two or more participating Startups.",
          },
          {
            text: "One Startup can apply for only one-use case.",
          },
        ].map((item, index) => (
          <Box
            component="li"
            key={index}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              mb: 2,
              listStyle: "none",
              position: "relative",
              pl: 3,
              "&::before": {
                content: `"${index + 1}."`,
                position: "absolute",
                left: 0,
                color: "#1976d2",
                fontWeight: 600,
              },
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                lineHeight: 1.6,
                fontSize: { xs: "0.95rem", md: "1rem" },
              }}
            >
              {item.hasLink ? (
                <>
                  Only Indian Tech{" "}
                  <Button
                    variant="text"
                    size="small"
                    href="https://www.startupindia.gov.in/content/sih/en/startup-scheme.html"
                    sx={{
                      p: 0,
                      minWidth: "auto",
                      textDecoration: "underline",
                      textTransform: "none",
                      fontSize: "inherit",
                      "&:hover": {
                        textDecoration: "underline",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    Start-ups
                  </Button>{" "}
                  can apply. The startup should not be a subsidiary company of
                  any foreign corporation.
                </>
              ) : (
                item.text
              )}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>

    <Divider sx={{ my: 3 }} />

    {/* Terms and Conditions Section */}
    <Box>
      <Typography
        variant="h6"
        sx={{
          color: "#d32f2f",
          fontWeight: 600,
          mb: 2,
          borderBottom: "2px solid #ffebee",
          pb: 1,
        }}
      >
        Terms and Conditions
      </Typography>

      <Box component="ol" sx={{ pl: 0, m: 0 }}>
        {[
          "During the Challenge, the Single Point of Contact (SPoC) would be contacted for all communications by the challenge implementing agency. Furthermore, the SPoC cannot be changed during the challenge without the prior consent of the implementing agency (C-DAC/MeitY).",
          "The SPoC will be required to use their E-mail ID and Mobile number for the purpose of Registration and Account Creation on the challenge portal for participating in the Challenge.",
          "Any correspondence with participating Startups will be done through the email id of the Single Point of Contact. Organizers are not liable in case of any email delivery failures.",
          "The challenge has three stages - In the first stage, leading to ideation, the proposals submitted online would be scrutinised and the qualifying Startups alone will move to the next stage ie Prototyping stage. In the second stage, the qualifying Startups from prototyping stage alone will move to the Minimum Viable Product (MVP) stage. In the third stage, qualifying startups from MVP stage will alone move to the next stage ie deployment stage which will be considered as finalists. One winner would be declared from the finalists per domain. Since use cases are short listed from 10 different domains, 10 winners would be announced.",
          "Startups may be called for multiple presentations and demonstrations of the work and may be required to provide clarifications as may be needed by the implementing agency/Jury during the challenge period.",
          "Startups shall maintain detailed documentation of their solution at all stages of the Challenge for reference, evaluation and record purposes, and such documentation will carry weightage as deemed fit by the jury. The Challenge Organizing Team, Ministry of Electronics & Information Technology (MeitY) or its representatives on its behalf reserve the right to review these documents at any time during the challenge period.",
          "Startups are allowed removal/voluntary withdrawal only once during the challenge period before the prototype stage. Any such step must be disclosed to the Challenge Organizing Team for approval. No other modification will be entertained.",
          "The Awards/funding disbursed under this challenge shall be spent for further enhancement and commercialization of the use case only. The awarded Startups will have to submit a declaration for that effect.",
          "The Intellectual Property Rights (IPR) of the product developed as part of the challenge shall be held jointly by MeitY and the Startup that developed it. However, MeitY will only exercise its IPR in case the winning team has no plans of bringing the solution for larger public use or commercialization within a stipulated time or fails to initiate its plan within a period of 12 months. In such cases, MeitY may transfer such rights to an appropriate Startups(ies). Also, MeitY reserves the right to hold the IPR for any strategic purpose of national interest.",
        ].map((text, index) => (
          <Box
            component="li"
            key={index}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              mb: 2.5,
              listStyle: "none",
              position: "relative",
              pl: 3,
              "&::before": {
                content: `"${index + 1}."`,
                position: "absolute",
                left: 0,
                color: "#d32f2f",
                fontWeight: 600,
              },
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                lineHeight: 1.6,
                fontSize: { xs: "0.95rem", md: "1rem" },
              }}
            >
              {text}
            </Typography>
          </Box>
        ))}

        {/* Special term 10 with sub-points */}
        <Box
          component="li"
          sx={{
            display: "flex",
            alignItems: "flex-start",
            mb: 2.5,
            listStyle: "none",
            position: "relative",
            pl: 3,
            "&::before": {
              content: '"10."',
              position: "absolute",
              left: 0,
              color: "#d32f2f",
              fontWeight: 600,
            },
          }}
        >
          <Box>
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                lineHeight: 1.6,
                fontSize: { xs: "0.95rem", md: "1rem" },
                mb: 1.5,
              }}
            >
              The solution should not violate/breach/copy already copyrighted,
              patented or existing products/tools/solutions in this market
              segment, and participants will solely be responsible for any legal
              disputes arising in the process and indemnify the organizers from
              any such obligations, including any losses, damages, rights,
              claims and actions of any kind arising from:
            </Typography>
            
            <Box component="ul" sx={{ pl: 2, mt: 1 }}>
              {[
                "an exclusion or disqualification of such participant pursuant to these rules",
                "late or unsuccessful efforts to notify winners of any prize",
                "forfeiture of a prize and the selection of an alternate winner",
                "late, lost, delayed, damaged, misdirected, incomplete, illegible or unintelligible entries",
                "telephone, electronic, hardware or software program, network, Internet, or computer malfunctions, failures or difficulties of any kind",
                "failed, incomplete, garbled or delayed computer transmissions",
                "any condition caused by events beyond control that may cause the Contest to be disrupted or corrupted",
                "any injuries, losses or damages of any kind relating to participation in this challenge",
              ].map((item, idx) => (
                <Box
                  component="li"
                  key={idx}
                  sx={{
                    mb: 1,
                    color: "#555",
                    fontSize: { xs: "0.9rem", md: "0.95rem" },
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Remaining terms */}
        {[
          "The participants must declare (in a hundred-rupee Non-Judicial Stamp Paper) that the product/solution submitted for the challenge is their own and that there is no Copyright Violation of any sort at any stage of the challenge.",
          "The participants are free to use free and open-source libraries and also ensure adherence to the terms of such open-source licenses. However, they are expected to make significant and original contributions to the core Blockchain/Web3 based use case solution.",
          "Secretary (MeitY)'s decision will be the final verdict for any dispute redressal.",
          "Any legal dispute shall be subject to the exclusive jurisdiction of the courts situated in New Delhi.",
        ].map((text, index) => (
          <Box
            component="li"
            key={index + 11}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              mb: 2.5,
              listStyle: "none",
              position: "relative",
              pl: 3,
              "&::before": {
                content: `"${index + 11}."`,
                position: "absolute",
                left: 0,
                color: "#d32f2f",
                fontWeight: 600,
              },
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                lineHeight: 1.6,
                fontSize: { xs: "0.95rem", md: "1rem" },
              }}
            >
              {text}
            </Typography>
          </Box>
        ))}

        {/* Term 15 with sub-points */}
        <Box
          component="li"
          sx={{
            display: "flex",
            alignItems: "flex-start",
            mb: 2.5,
            listStyle: "none",
            position: "relative",
            pl: 3,
            "&::before": {
              content: '"15."',
              position: "absolute",
              left: 0,
              color: "#d32f2f",
              fontWeight: 600,
            },
          }}
        >
          <Box>
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                lineHeight: 1.6,
                fontSize: { xs: "0.95rem", md: "1rem" },
                mb: 1.5,
              }}
            >
              The participant should share the following:
            </Typography>
            
            <Box component="ul" sx={{ pl: 2, mt: 1 }}>
              {[
                "Complete Source Code(including all the libraries)",
                "Executable Files (along with instructions)",
                "Documentation of Software design, development and testing",
              ].map((item, idx) => (
                <Box
                  component="li"
                  key={idx}
                  sx={{
                    mb: 1,
                    color: "#555",
                    fontSize: { xs: "0.9rem", md: "0.95rem" },
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Final terms */}
        {[
          "It may be noted that funds will be transferred only to the bank accounts of Startups and not to the bank accounts of individuals.",
          "Anyone found non-compliant with the terms and conditions will be debarred from participation in the challenge.",
          "*C-DAC/MeitY reserves the right, at its sole discretion, to cancel, terminate, suspend this challenge or change, add, and modify the rules, prizes without prior notice. In no event shall C-DAC/MeitY or other organizers be liable for any claims, losses, expenses or damages, arising out of or in connection with the Challenge.",
        ].map((text, index) => (
          <Box
            component="li"
            key={index + 16}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              mb: 2.5,
              listStyle: "none",
              position: "relative",
              pl: 3,
              "&::before": {
                content: `"${index + 16}."`,
                position: "absolute",
                left: 0,
                color: "#d32f2f",
                fontWeight: 600,
              },
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                lineHeight: 1.6,
                fontSize: { xs: "0.95rem", md: "1rem" },
                fontStyle: index === 2 ? "italic" : "normal",
              }}
            >
              {text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  </Box>
</AccordionDetails>

              </Accordion>

              <Stack
                direction="row"
                spacing={2}
                sx={{ justifyContent: "center", mt: 4 }}
              >
                {/* <Button
                  variant="outlined"
                  color="primary"
                  sx={{ px: 4, py: 1.5, fontWeight: 600 }}
                  href="https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/198117.pdf"
                  target="_blank"
                >
                  Startup India Notification
                </Button> */}

                <Button
                  variant="outlined"
                  color="primary"
                  sx={{ px: 4, py: 1.5, fontWeight: 600 }}
                  href="/Eligibility-Criteria-T&C.docx"
                  target="_blank"
                >
                  Download Guidelines PDF
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Fade>
    </Box>
  );
};

export default StartupHighlights;
