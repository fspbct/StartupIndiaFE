import * as XLSX from 'xlsx';

const generateStartupExcel = (startup) => {
  // Flatten startup data into different sheets
  
  // 1. General Information Sheet
  const generalInfo = [
    ['Field', 'Value'],
    ['ID', startup._id],
    ['User ID', startup.userId],
    ['Status', startup.status],
    ['Startup Name', startup.startupName],
    ['SPoC Name', startup.spokName],
   ['SPoC Email', startup.email],
    ['SPoC Contact Number', startup.contactNumber],


    ['Incorporation Number', startup.incorporationOrRegistrationNumber],
    ['Incorporation Date', startup.incorporationOrRegistrationDate],
    ['DIPP Recognition Number', startup.dippRecognitionNumber],
    ['GST Number', startup.gstNumber],
    
    ['Address', startup.address],
    ['Pincode', startup.pincode],
    ['State', startup.state],
    ['District', startup.district],
    ['Company PAN', startup.companyPan],
    ['Website URL', startup.websiteUrl],
    ['Product Description', startup.productOrServiceDescription],
    ['Product Demo Video', startup.productDemoVideoUrl],
    ['Scalability Details', startup.scalabilityDetails],
    ['Revenue Model', startup.revenueModel],
    ['Innovativeness Details', startup.innovativenessDetails],
    ['Social Impact', startup.socialImpact],
    ['Award Domain', startup.awardDomain],
    ['Technology Readiness Level', startup.technologyReadinessLevel],
    ['Trade Registrations', startup.tradeRegistrations],
    ['Other Info', startup.otherInfo],
    ['Award Title', startup.awardTitle],
    ['Created At', startup.createdAt],
    ['Updated At', startup.updatedAt]
  ];

  // 2. Financial Data Sheet
  const financials = startup.businessDetails?.financials || {};
  const financialData = [
    ['Metric', '2022-2023', '2023-2024', '2024-2025'],
    ['Volume of Sale', financials.volumeOfSale?.['2022_2023'], financials.volumeOfSale?.['2023_2024'], financials.volumeOfSale?.['2024_2025']],
    ['Net Revenue', financials.netRevenue?.['2022_2023'], financials.netRevenue?.['2023_2024'], financials.netRevenue?.['2024_2025']],
    ['Net Profit', financials.netProfit?.['2022_2023'], financials.netProfit?.['2023_2024'], financials.netProfit?.['2024_2025']],
    ['Turnover', financials.turnover?.['2022_2023'], financials.turnover?.['2023_2024'], financials.turnover?.['2024_2025']],
    ['Active Users', financials.activeUsers?.['2022_2023'], financials.activeUsers?.['2023_2024'], financials.activeUsers?.['2024_2025']]
  ];

  // 3. Founders Sheet
  const foundersData = [['Name', 'Gender', 'Email', 'Contact Number', 'Residential Address', 'PAN Number']];
  startup.founders?.forEach(founder => {
    foundersData.push([
      founder.name,
      founder.gender,
      founder.email,
      founder.contactNumber,
      founder.residentialAddress,
      founder.panNumber
    ]);
  });

  // 4. Documents Sheet
  const documentsData = [['Document Type', 'File Names']];
  documentsData.push(['Financial Documents', startup.businessDetails?.financialDocuments?.join(', ') || '']);
  documentsData.push(['DIPP Recognition Files', startup.dippRecognitionNumberFile?.join(', ') || '']);
  documentsData.push(['GST Files', startup.gstNumberFile?.join(', ') || '']);
  documentsData.push(['Product Images', startup.productImages?.join(', ') || '']);
  documentsData.push(['Pitch Deck Documents', startup.pitchDeckDocuments?.join(', ') || '']);
  documentsData.push(['Patent Documents', startup.patentDocuments?.join(', ') || '']);
  documentsData.push(['Funding Documents', startup.fundingDocuments?.join(', ') || '']);
  documentsData.push(['TRL Documents', startup.trlDocuments?.join(', ') || '']);
  documentsData.push(['Trade Registration Documents', startup.tradeRegistrationDocuments?.join(', ') || '']);

  // Create workbook and worksheets
  const wb = XLSX.utils.book_new();
  
  const ws1 = XLSX.utils.aoa_to_sheet(generalInfo);
  const ws2 = XLSX.utils.aoa_to_sheet(financialData);
  const ws3 = XLSX.utils.aoa_to_sheet(foundersData);
  const ws4 = XLSX.utils.aoa_to_sheet(documentsData);

  XLSX.utils.book_append_sheet(wb, ws1, "General Info");
  XLSX.utils.book_append_sheet(wb, ws2, "Financials");
  XLSX.utils.book_append_sheet(wb, ws3, "Founders");
  XLSX.utils.book_append_sheet(wb, ws4, "Documents");

  // Generate Excel file and download
  const fileName = `${startup.startupName || 'startup'}_details_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(wb, fileName);
};
