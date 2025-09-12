import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import React, { useState, useCallback, useMemo } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  IconButton,
  Box,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useRouter } from "next/router";

// const awards = [
//     {
//         id: 1,
//         title: 'Digital Health Profile and healthcare management',
//         image: '/awards1/Domain images for Circle(startup india)/Digital Health Profile and healthcare management.png',
//         category: 'Healthcare',
//         domain: 'Health and Family Welfare'
//     },
//     {
//         id: 2,
//         title: 'Certification',
//         image: '/awards1/Domain images for Circle(startup india)/Certification.png',
//         category: 'General',
//         domain: 'Social Justice and Empowerment'
//     },
//     {
//         id: 3,
//         title: 'Power efficiency',
//         image: '/awards1/Domain images for Circle(startup india)/Power efficiency.png',
//         category: 'Energy',
//         domain: 'Power'
//     },
//     {
//         id: 4,
//         title: 'Blockchain based eco system for farmers',
//         image: '/awards1/Domain images for Circle(startup india)/Blockchain based eco system for farmers.png',
//         category: 'Agriculture',
//         domain: 'Agriculture and Farmers Welfare'
//     },
//     {
//         id: 5,
//         title: 'Preventing Insurance Fraud',
//         image: '/awards1/Domain images for Circle(startup india)/Preventing Insurance Fraud.png',
//         category: 'Insurance',
//         domain: 'Financial Services'
//     },
//     {
//         id: 6,
//         title: 'India as a leading global destination by 2047',
//         image: '/awards1/Domain images for Circle(startup india)/India as a leading global destination by 2047.png',
//         category: 'Tourism',
//         domain: 'Tourism'
//     },
//     {
//         id: 7,
//         title: 'Blockchain-Based Port Logistics and Shipment Tracking',
//         image: '/awards1/Domain images for Circle(startup india)/Blockchain-Based Port Logistics and Shipment Tracking.png',
//         category: 'Logistics',
//         domain: 'SCM'
//     },
//     {
//         id: 8,
//         title: 'Sustainability Provenance (CSR Reporting on a Blockchain)',
//         image: '/awards1/Domain images for Circle(startup india)/Sustainability Provenance (CSR Reporting on a Blockchain).png',
//         category: 'Sustainability',
//         domain: 'Corporate Affairs'
//     },
//     {
//         id: 9,
//         title: 'Disbursement of funds to verified MSMEs and startups',
//         image: '/awards1/Domain images for Circle(startup india)/Disbursement of funds to verified MSMEs and startups.png',
//         category: 'Finance',
//         domain: 'Financial Services'
//     },
//     {
//         id: 10,
//         title: 'Leveraging blockchain for various IT solutions and e-governance services of the state',
//         image: '/awards1/Domain images for Circle(startup india)/Leveraging blockchain for various IT solutions and e-governance services of the state.png',
//         category: 'Governance',
//         domain: 'Electronics and Information Technology'
//     },
//     {
//         id: 11,
//         title: 'Agri Food Certification for producers and consumers',
//         image: '/awards1/Domain images for Circle(startup india)/Agri Food Certification for producers and consumers.png',
//         category: 'Agriculture',
//         domain: 'Agriculture and Farmers Welfare'
//     },
//     {
//         id: 12,
//         title: 'Media & Entertainment – Streamlining royalty Payments',
//         image: '/awards1/Domain images for Circle(startup india)/Media & Entertainment – Streamlining royalty Payments.png',
//         category: 'Entertainment',
//         domain: 'IT & Communication'
//     },
//     {
//         id: 13,
//         title: 'Supply Chain Management – Coffee Board',
//         image: '/awards1/Domain images for Circle(startup india)/Supply Chain Management – Coffee Board.png',
//         category: 'Supply Chain',
//         domain: 'SCM'
//     },
//     {
//         id: 14,
//         title: 'Clinical Trials and Research Registry',
//         image: '/awards1/Domain images for Circle(startup india)/Clinical Trials and Research Registry.png',
//         category: 'Healthcare',
//         domain: 'Health and Family Welfare'
//     },
//     {
//         id: 15,
//         title: 'Medical Device Integration and IoT security',
//         image: '/awards1/Domain images for Circle(startup india)/Medical Device Integration and IoT security.png',
//         category: 'Healthcare',
//         domain: 'Health and Family Welfare'
//     },
//     {
//         id: 16,
//         title: 'Streamlined Medical Insurance & billing',
//         image: '/awards1/Domain images for Circle(startup india)/Streamlined Medical Insurance & billing.png',
//         category: 'Healthcare',
//         domain: 'Financial Services'
//     },
//     {
//         id: 17,
//         title: 'Enhancing Telemedicine with Blockchain',
//         image: '/awards1/Domain images for Circle(startup india)/Enhancing Telemedicine with Blockchain.png',
//         category: 'Healthcare',
//         domain: 'Health and Family Welfare'
//     },
//     {
//         id: 18,
//         title: 'Competitive Bidding and Tender Transparency Systems',
//         image: '/awards1/Domain images for Circle(startup india)/Competitive Bidding and Tender Transparency Systems.png',
//         category: 'Governance',
//         domain: 'Bidding and Tender'
//     },
//     {
//         id: 19,
//         title: 'Judicial Data and Court Record Management',
//         image: '/awards1/Domain images for Circle(startup india)/Judicial Data and Court Record Management.png',
//         category: 'Legal',
//         domain: 'Law and Justice'
//     },
//     {
//         id: 20,
//         title: 'Cross-Border Education credential verification',
//         image: '/awards1/Domain images for Circle(startup india)/Cross-Border Education credential verification.png',
//         category: 'Education',
//         domain: 'Education'
//     }
// ];

// Group awards by domain

const awards = [

    {
    id: 3,
    title: "Power efficiency",
    image:
      "/awards1/Domain images for Circle(startup india)/Power efficiency.png",
    category: "Immutable Renewable Energy Certificates",
    domain: "Power",
  },
  {
    id: 1,
    title: "Digital Health Profile and healthcare management",
    image:
      "/awards1/Domain images for Circle(startup india)/Digital Health Profile and healthcare management.png",
    category: "Healthcare",
    domain: "Health and Family Welfare",
  },
  {
    id: 2,
    title: "Social Justice and Empowerment",
    image: "/awards1/Domain images for Circle(startup india)/Certification.png",
    category: "Social Welfare and Subsidy Distribution",
    domain: "Social Justice and Empowerment",
  },
  
   
  {
    id: 3,
    title: "Intellectual Property Rights (IPR) Management",
    image:
      "/awards1/Domain images for Circle(startup india)/Power efficiency.png",
    category: "Intellectual Property Rights (IPR) Management",
    domain: "Intellectual Property Rights (IPR) Management",
  },
   {
    id: 3,
    title: "Insurance",
    image:
      "/awards1/Domain images for Circle(startup india)/Power efficiency.png",
    category: "Crop Insurance",
    domain: "Insurance",
  },
  {
    id: 3,
    title: "Inner Line Permit",
    image:
      "/awards1/Domain images for Circle(startup india)/Power efficiency.png",
    category: "Inner Line Permit",
    domain: "Inner Line Permit",
  },
  {
    id: 4,
    title: "Agriculture and Farmers Welfare",
    image:
      "/awards1/Domain images for Circle(startup india)/Blockchain based eco system for farmers.png",
    category: "Digital Agriculture Marketplaces",
    domain: "Agriculture and Farmers Welfare",
  },
  
  {
    id: 6,
    title: "India as a leading global destination by 2047",
    image:
      "/awards1/Domain images for Circle(startup india)/India as a leading global destination by 2047.png",
    category: "Tourism",
    domain: "Tourism",
  },
  
  
  
  {
    id: 11,
    title: "Agri Food Certification for producers and consumers",
    image:
      "/awards1/Domain images for Circle(startup india)/Agri Food Certification for producers and consumers.png",
    category: "Agriculture",
    domain: "Agriculture and Farmers Welfare",
  },

 
  {
    id: 14,
    title: "Clinical Trials and Research Registry",
    image:
      "/awards1/Domain images for Circle(startup india)/Clinical Trials and Research Registry.png",
    category: "Healthcare",
    domain: "Health and Family Welfare",
  },
  {
    id: 15,
    title: "Medical Device Integration and IoT security",
    image:
      "/awards1/Domain images for Circle(startup india)/Medical Device Integration and IoT security.png",
    category: "Healthcare",
    domain: "Health and Family Welfare",
  },
  {
    id: 16,
    title: "Financial Services",
    image:
      "/awards1/Domain images for Circle(startup india)/Streamlined Medical Insurance & billing.png",
    category: "GST and Taxation",
    domain: "Financial Services",
  },
  {
    id: 17,
    title: "Enhancing Telemedicine with Blockchain",
    image:
      "/awards1/Domain images for Circle(startup india)/Enhancing Telemedicine with Blockchain.png",
    category: "Healthcare",
    domain: "Health and Family Welfare",
  },
  {
    id: 18,
    title: "Bidding and Tender",
    image:
      "/awards1/Domain images for Circle(startup india)/Competitive Bidding and Tender Transparency Systems.png",
    category: "Public Procurement and Government e-Marketplace",
    domain: "Bidding and Tender",
  },
  {
    id: 19,
    title: "Law and Justice",
    image:
      "/awards1/Domain images for Circle(startup india)/Judicial Data and Court Record Management.png",
    category: "Chain-of-custody for Digital Evidence",
    domain: "Law and Justice",
  },
 
];
const awardsByDomain = awards.reduce((acc, award) => {
  if (!acc[award.domain]) {
    acc[award.domain] = [];
  }
  acc[award.domain].push(award);
  return acc;
}, {});

// Move content outside component to prevent recreation
const AWARD_CONTENTS = {
  "Digital Health Profile and healthcare management": `Every visit to a new doctor involves creating a new file, explaining medical history and maintaining reports, prescriptions etc. Not only is this process burdensome but risky as one could easily lose a report/ prescription or miss highlighting an important fact to the doctor. Also, medical data is personal and highly confidential but multiple agencies have been wrongfully exploiting this data for driving sales and market reach. Blockchain can also be applied for a secure and flexible ecosystem for exchanging electronic health records (EHRs). Using blockchain technology, such a situation can be addressed. A Digital Health Profile of each person can be created, and this will act as a single source of all medical records. Blockchain can also find its application in clinical trial management.`,

  "Certification": `Blockchain technology can enhance the issuance and verification (such as OBC/SC/ST certifications) by ensuring transparency, security, and immutability of records. By storing certification data on a blockchain, it would be nearly impossible to forge or tamper with the certificates, thereby reducing fraudulent claims and ensuring that benefits reach the intended beneficiaries. This technology could also streamline the verification process for educational institutions, employers, and government services, making it faster and more efficient. Additionally, blockchain could facilitate a more accessible and transparent system for applicants, allowing them to track their application status in real-time and ensure that their certifications are recognized across various platforms and services without the need for repetitive verification.`,

  "Power efficiency": `Blockchain technology can significantly catalyse the energy sector, by enabling decentralized, secure, and transparent energy trading and distribution. The technology's application can facilitate peer-to-peer trading of renewable energy, eliminating intermediaries and reducing transaction costs. This encourages the integration and utilization of renewable energy sources, such as rooftop solar systems, by allowing consumers to become both producers and sellers of energy. Moreover, blockchain can support the implementation of renewable energy certificate mechanisms, ensuring the authenticity and traceability of green energy transactions. For smart meters, a record of produced and consumed electricity for each user in the grid can be maintained on a blockchain with credits/currency allocated to the user for surplus power supply and credits redeemed for power consumption. This will essentially create a transparent, hassle-free and efficient energy market. `,

  "Blockchain based eco system for farmers": ` Envisioning an ecosystem where blockchain-powered supply chains grant farmers direct market access and fair pricing, where secure land registries unlock access to credit, smart contracts automate precision farming practices, and where decentralized micro-insurance cushions against financial risks. By fostering such game-changing solutions, it can revolutionize the agricultural landscape, and ultimately working towards the goal of doubling farmers’ income. Blockchain technology can be leveraged for quicker assessment of crop losses, assessment of compensation and the expedited settlement of claims.`,

  "Preventing Insurance Fraud": `Despite the rise of online brokers, many consumers still call insurance brokers by phone to purchase new policies. Policies are often processed on paper contracts, which means claims and payments are error-prone and require human supervision. Compounding this is the inherent complexity of insurance, which involves consumers, brokers, insurers, and reinsurers, as well as insurance’s main product — risk. Each step in this collaborative process represents a potential point of failure in the overall system, where information can be lost, policies misinterpreted, and settlement times lengthened. The proposed solution consists in the creation of a blockchain-based system, in which every insurance company would be a node of the network. Some of the areas where blockchain can prove transformational for insurance industry are as Identity management, Provenance Tracking of property and assets, decentralised Validation and Reduced Manual Interpretation.`,

  "India as a leading global destination by 2047": `Blockchain technology can significantly boost India's tourism industry by enhancing the transparency, security, and efficiency of transactions within the sector. The applicability is also in alignment with the National Digital Tourism Mission. Blockchain can help streamline the booking and payment processes for tourists, ensuring a more secure and seamless experience. This technology can also be used to authenticate and secure travel documents, reduce fraud, and improve customer trust. Furthermore, blockchain enables the creation of immutable records of historical and cultural sites, offering a new way to preserve and share India's rich heritage. The Ministry of Tourism's initiatives, such as the 'Visit India Year' and the development of tourist destinations through Public-Private Partnerships, can leverage blockchain to attract investments and improve the overall tourist experience. Moreover, the technology can enhance the engagement and educational aspects of the Yuva Tourism Club by securing and managing digital credentials for participants, facilitating transparent and efficient record-keeping of activities and achievements. Blockchain could also enable a more interactive and rewarding experience for young ambassadors through tokenization of participation in activities.  `,
  "Blockchain-Based Port Logistics and Shipment Tracking": `The existing logistics and shipment management processes at ports involve numerous stakeholders, including shipping companies, customs officials, port authorities, freight forwarders, and logistics service providers. The processes are heavily reliant on manual paperwork, prone to human error, delays, discrepancies in documentation, and lack real-time tracking. This leads to inefficiencies, increased administrative costs, delayed cargo clearance, and reduced transparency for both stakeholders and clients.
Implementation of blockchain technology to create a decentralized, transparent, and secure ledger system that integrates all port logistics and shipment activities. Each cargo shipment would be tokenized and recorded on the blockchain, ensuring real-time tracking from departure to arrival. Smart contracts would automate document verification, customs clearances, and payment settlements, significantly reducing paperwork, processing times, and potential for human error or fraud.`,

  "Sustainability Provenance (CSR Reporting on a Blockchain)": `is a strong need for an immutable, common, secure, and distributed ledger that can be shared among various stakeholders who may have trust issues. Blockchain technology has the potential to revolutionize Corporate Social Responsibility (CSR) reporting in India by providing transparency, security, and accountability. Through blockchain, companies can securely record and verify their CSR activities, ensuring that funds are allocated as intended and results are accurately documented. This tamper-resistant ledger not only instils trust but also allows stakeholders to track and verify CSR initiatives in real-time, fostering greater corporate accountability and contributing to a more transparent and socially responsible business ecosystem in India.`,

  "Disbursement of funds to verified MSMEs and startups": `1) Leveraging blockchain for supply chain management or 2) Disbursement of funds to verified MSMEs and startups.`,

  "Leveraging blockchain for various IT solutions and e-governance services of the state": `Leveraging blockchain for various IT solutions and e-governance services of the state. `,

  "Agri Food Certification for producers and consumers": `A Blockchain-Based Agri-Food Certification System provides a transparent, tamper-proof, and trustworthy way to certify and track agricultural products from farm to fork. It empowers producers, certifying bodies, distributors and consumers by enabling trust, traceability and real-time verification.`,

  "Media & Entertainment – Streamlining royalty Payments": `On a blockchain-based platform, artists can upload original works, self-publish, control licensing options, and manage distributions. Royalty payments can be programmed into a smart contract for every piece of content and can be automatically paid out to the creator upon usage.`,

  "Supply Chain Management – Coffee Board": `Implementing Traceability in Coffee Value chain to meet the
European Union Deforestation Regulation (EUDR) Compliance`,

  "Clinical Trials and Research Registry": `Clinical trials are often subject to data manipulation and inefficiencies in participant recruitment and data management. Blockchain ensures that clinical trial data is immutable, enhancing trust in research outcomes. Smart contracts can automate participant onboarding, eligibility verification, and consent management. Researchers can securely share trial results and updates with stakeholders, improving collaboration.`,

  "Medical Device Integration and IoT security": `As the Internet of Medical Things (IoMT) grows, integrating devices and ensuring their security is critical. Blockchain can help in validating devices connected to a network, preventing unauthorized access. Sensor data can be securely recorded on the blockchain, ensuring accuracy for clinical use.`,

  "Streamlined Medical Insurance & billing": `Billing errors and fraud are prevalent issues in healthcare, leading to delays and increased costs for providers and patients alike. Smart Contracts can be used to automate claim processing by verifying policyholder details and transaction conditions. Blockchain’s transparency reduces false claims and billing inaccuracies and ensures faster reimbursements for patients and providers through automated verification.`,

  "Enhancing Telemedicine with Blockchain": `Telemedicine has seen exponential growth, but it comes with concerns about data security and verification of practitioners. Patient data and consultations can be encrypted and stored securely on the blockchain. Blockchain verifies practitioner credentials, ensuring patient trust. Patients and providers can use blockchain-based platforms for secure and transparent transactions.`,

  "Competitive Bidding and Tender Transparency Systems": `The tendering process is generally used by governments and companies to procure goods or services from manufacturing companies or service providers. Blockchain based tendering systems ensures transparency and help to overcome security issues in Tender creation and publishing process, Bidding process, Evaluation and Negotiation of the bid and Selection of the Winning bid.`,

  "Judicial Data and Court Record Management": `A judicial system combining blockchain and IPFS ensures the correctness and privacy of electronic evidence and improves data sharing among judicial institutions.

The system is not only limited to electronic evidence storage but also adds details such as case information publication, authority management regulatory review, etc.`,

  "Cross-Border Education credential verification": `A Blockchain-Based Cross-Border Education Credential Verification system leverages blockchain’s decentralized, immutable, and transparent nature to verify academic credentials issued by educational institutions across different countries.`,

  "International Patient record management": `A Blockchain-Based International Patient Record Management System can be designed to securely store, manage, and share patients' health records across borders, ensuring privacy, and tamper-proof medical history access regardless of location.`,
};

// Memoized individual slide component
const AwardSlide = React.memo(({ award, onOpenDialog }) => {
  const handleClick = useCallback(() => {
    onOpenDialog(award);
  }, [award, onOpenDialog]);

  return (
    <Box sx={{ textAlign: "center" }}>
      <Box
        sx={{
          width: 180,
          height: 180,
          mx: "auto",
          borderRadius: "50%",
          overflow: "hidden",
          mb: 2,
          position: "relative",
        }}
      >
        <Image
          src={award.image}
          alt={award.title}
          layout="fill"
          objectFit="cover"
          quality={75}
          loading="lazy"
        />
      </Box>

      {/* Domain chip */}
      <Chip
        label={award.domain}
        size="small"
        sx={{
          mb: 1,
          backgroundColor: "#e3f2fd",
          color: "#1976d2",
          fontSize: "12px",
          fontWeight: 500,
        }}
      />

      <Button
        variant="contained"
        onClick={handleClick}
        sx={{
          width: 220,
          height: 60,
          backgroundColor: "#6666cc",
          textTransform: "none",
          borderRadius: 2,
          whiteSpace: "normal",
          fontWeight: 500,
          fontSize: "14px",
          lineHeight: 1.3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          mx: "auto",
          "&:hover": {
            backgroundColor: "#5555bb",
          },
        }}
      >
        {award.title}
      </Button>
    </Box>
  );
});

AwardSlide.displayName = "AwardSlide";

const StartupAwardsCarousel = () => {
  const [selectedAward, setSelectedAward] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState("All");
  const router = useRouter();

  // Memoized handlers
  const handleOpenDialog = useCallback((award) => {
    setSelectedAward(award);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    setSelectedAward(null);
  }, []);

  const handleApplyNow = useCallback(() => {
    if (selectedAward) {
      router.push({
        pathname: "/register",
        query: {
          awardId: selectedAward.id,
          awardTitle: selectedAward.title,
          awardCategory: selectedAward.category,
          awardDomain: selectedAward.domain, // Add domain to the query
        },
      });
      setOpen(false);
      setSelectedAward(null);
    }
  }, [router, selectedAward]);

  // Get unique domains for filtering
  const domains = useMemo(() => {
    const uniqueDomains = [...new Set(awards.map((award) => award.domain))];
    return ["All", ...uniqueDomains.sort()];
  }, []);

  // Filter awards based on selected domain
  const filteredAwards = useMemo(() => {
    if (selectedDomain === "All") {
      return awards;
    }
    return awards.filter((award) => award.domain === selectedDomain);
  }, [selectedDomain]);

  // Memoized content
  const dialogContent = useMemo(() => {
    if (!selectedAward) return "";
    return AWARD_CONTENTS[selectedAward.title] || "";
  }, [selectedAward]);

  // Memoized slides
  const slides = useMemo(
    () =>
      filteredAwards.map((award) => (
        <SwiperSlide key={award.id}>
          <AwardSlide award={award} onOpenDialog={handleOpenDialog} />
        </SwiperSlide>
      )),
    [filteredAwards, handleOpenDialog]
  );

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 0 }, textAlign: "center" }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        Categories for <br />
        <Box
          component="span"
          sx={{ color: "#2e3c50", borderBottom: "3px solid orange" }}
        >
          Startup Challenge 2025
        </Box>
      </Typography>

      {/* Domain Filter Buttons */}
      <Box
        sx={{
          mt: 4,
          mb: 4,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 1,
        }}
      >
        {domains.map((domain) => (
          <Button
            key={domain}
            variant={selectedDomain === domain ? "contained" : "outlined"}
            onClick={() => setSelectedDomain(domain)}
            sx={{
              mb: 1,
              textTransform: "none",
              fontSize: "12px",
              backgroundColor:
                selectedDomain === domain ? "#6666cc" : "transparent",
              borderColor: "#6666cc",
              color: selectedDomain === domain ? "white" : "#6666cc",
              "&:hover": {
                backgroundColor:
                  selectedDomain === domain
                    ? "#5555bb"
                    : "rgba(102, 102, 204, 0.1)",
              },
            }}
          >
            {domain}
          </Button>
        ))}
      </Box>

      <Box sx={{ mt: 6 }}>
        <Swiper
          key={selectedDomain}
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={40}
          slidesPerView={4}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={filteredAwards.length > 4}
          observer={true}
          observeParents={true}
          lazy={true}
          navigation={true}
          onInit={(swiper) => {
            // Style next button
            Object.assign(swiper.navigation.nextEl.style, {
              color: "#1976d2",
              fontSize: "18px",
              width: "30px",
              height: "30px",
            });
            // Style prev button
            Object.assign(swiper.navigation.prevEl.style, {
              color: "#1976d2",
              fontSize: "18px",
              width: "30px",
              height: "30px",
            });
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            900: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
        >
          {slides}
        </Swiper>
      </Box>

      {/* Single dialog rendered conditionally */}
      {open && selectedAward && (
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth="md"
          fullWidth
          keepMounted={false}
          PaperProps={{
            sx: {
              borderRadius: 2,
              maxHeight: "80vh",
            },
          }}
        >
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#6666cc",
              color: "white",
              fontWeight: 600,
              fontSize: "1.25rem",
              py: 2,
            }}
          >
            <Box>
              {selectedAward.title}
              <Typography
                variant="caption"
                sx={{ display: "block", opacity: 0.8, mt: 0.5 }}
              >
                Domain: {selectedAward.domain} | Category:{" "}
                {selectedAward.category}
              </Typography>
            </Box>
            <IconButton
              onClick={handleClose}
              sx={{
                color: "white",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <br />
          <DialogContent
            sx={{
              padding: 3,
              backgroundColor: "#fafafa",
            }}
          >
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.7,
                textAlign: "justify",
                fontSize: "16px",
                color: "#333",
              }}
            >
              {dialogContent}
            </Typography>
          </DialogContent>

          <DialogActions
            sx={{
              padding: 3,
              backgroundColor: "#fafafa",
              justifyContent: "center",
            }}
          >
            {/* <Button
                            onClick={handleApplyNow}
                            variant="contained"
                            sx={{
                                backgroundColor: '#6666cc',
                                color: 'white',
                                fontWeight: 600,
                                fontSize: '16px',
                                paddingX: 4,
                                paddingY: 1.5,
                                borderRadius: 2,
                                textTransform: 'none',
                                '&:hover': {
                                    backgroundColor: '#5555bb',
                                }
                            }}
                        >
                            Apply Now
                        </Button> */}
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

export default StartupAwardsCarousel;
