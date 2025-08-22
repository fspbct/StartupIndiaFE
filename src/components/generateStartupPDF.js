import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// You can import logoBase64 or pass it to the function
export const generateStartupPDF = (startup, logoBase64 = null) => {
  const doc = new jsPDF();

  // === HEADER: Logo ===
  if (logoBase64) {
    const pageWidth = doc.internal.pageSize.getWidth();
    const logoWidth = 40;
    const logoX = (pageWidth - logoWidth) / 2;
    doc.addImage(logoBase64, "PNG", logoX, 10, logoWidth, 15);
  }

  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 180, 20, {
    align: "right",
  });

  // Move below logo
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(0);
  doc.text("Startup Report", 14, 30);

  // === Utility Functions ===
  const getLastY = () => doc.lastAutoTable?.finalY || 35;

  const sectionTitle = (title) => {
    const y = getLastY() + 10;
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.setFont("helvetica", "bold");
    doc.text(title, 14, y);
  };

  const addTable = (body) => {
    const startY = getLastY() + 5;
    autoTable(doc, {
      startY,
      head: [["Field", "Value"]],
      body,
      theme: "grid",
      headStyles: { fillColor: [33, 150, 243], textColor: 255 },
      styles: { fontSize: 10, cellPadding: 3 },
      margin: { left: 14, right: 14 },
    });
  };

  const addTextRow = (label, value) => {
    const y = getLastY() + 10;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`${label}: ${value || "N/A"}`, 14, y);
  };

  sectionTitle("awardDomain");
  addTable([["awardDomain", startup.awardDomain]]);
  if (startup.submitIdea && startup.submitIdea.trim()) {
    sectionTitle("submitIdea");
    addTable([["submitIdea", startup.submitIdea]]);
  }

  // === 1. Startup Info ===
  sectionTitle("Startup Information");
  addTable([
    ["Startup Name", startup.startupName],
    ["Email", startup.email],
    ["Contact Number", startup.contactNumber],
    ["Industry", startup.industry],
    ["Sector", startup.sector],
    ["Website URL", startup.websiteUrl],
    [
      "Address",
      `${startup.address}, ${startup.district}, ${startup.state} - ${startup.pincode}`,
    ],
    ["Company PAN", startup.companyPan],
    [
      "Incorporation/Registration No.",
      startup.incorporationOrRegistrationNumber,
    ],
    ["DIPP Recognition No.", startup.dippRecognitionNumber],
  ]);

  // === 2. Founders ===
  if (startup.founders?.length) {
    sectionTitle("Founders");
    const founderRows = startup.founders.map((f, i) => [
      `Founder ${i + 1}`,
      `Name: ${f.name}
Gender: ${f.gender}
Email: ${f.email}
Contact: ${f.contactNumber}
PAN: ${f.panNumber}
Address: ${f.residentialAddress}`,
    ]);
    addTable(founderRows);
  }

  // === 3. Product / Service Info ===
  sectionTitle("Product / Service Information");
  addTable([
    ["Description", startup.productOrServiceDescription],
    ["Demo Video URL", startup.productDemoVideoUrl],
    ["Revenue Model", startup.revenueModel],
    ["Scalability Details", startup.scalabilityDetails],
    ["Innovativeness", startup.innovativenessDetails],
    ["Social Impact", startup.socialImpact],
    ["Patent Details", startup.patentDetails],
    ["Funding Raised", startup.fundingRaised],
    ["Technology Readiness Level", startup.technologyReadinessLevel],
    ["Trade Registrations", startup.tradeRegistrations],
    ["Other Info", startup.otherInfo],
    ["Award Title", startup.awardTitle],
  ]);

  // === 4. Financials ===
  const fin = startup.businessDetails?.financials;
  if (fin) {
    sectionTitle("Business Financials");

    const finYears = Object.keys(fin.volumeOfSale || {});
    const financialRows = finYears.map((year) => [
      year,
      `Volume of Sale: ${fin.volumeOfSale[year]}\nNet Revenue: ${fin.netRevenue[year]}\nNet Profit: ${fin.netProfit[year]}\nTurnover: ${fin.turnover[year]}\nActive Users: ${fin.activeUsers[year]}\nCustomer Acquisition Cost: ${fin.customerAcquisitionCost[year]}\nEmployees Hired: ${fin.employeesHired[year]}\nR&D Expenses: ${fin.rndExpenses[year]}`,
    ]);
    addTable(financialRows);

    // sectionTitle("Customer Lifetime Value");
    // addTextRow("Customer Lifetime Value", startup.businessDetails.customerLifetimeValue);
    sectionTitle("Customer Lifetime Value");
    addTable([
      [
        "Customer Lifetime Value",
        startup.businessDetails.customerLifetimeValue,
      ],
    ]);
  }

  // === 5. WATERMARK: "CONFIDENTIAL" ===
  const totalPages = doc.internal.getNumberOfPages();

  // === 6. Page Footer ===
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(
      `Page ${i} of ${totalPages}`,
      doc.internal.pageSize.getWidth() - 40,
      doc.internal.pageSize.getHeight() - 10
    );
  }

  // === Save PDF ===
  doc.save(`${startup.startupName || "Startup"}_Report.pdf`);
};
