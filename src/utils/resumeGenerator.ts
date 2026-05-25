import { jsPDF } from "jspdf";

export const generateResumePDF = () => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  // A4 dimensions: 210mm x 297mm
  const pageWidth = 210;
  const leftMargin = 18;
  const contentWidth = pageWidth - (leftMargin * 2); // 174mm

  // --- TOP PROFESSIONAL HEADER BANNER ---
  // Royal blue background block to match original style perfectly
  doc.setFillColor(21, 98, 203); // Perfect royal blue: rgb(21, 98, 203)
  doc.rect(0, 0, pageWidth, 26, "F");

  // Name (Centred, Bold, White)
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Vudem Rishwith Reddy", pageWidth / 2, 12, { align: "center" });

  // Subheaders Contact (White, Regular, Small)
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(
    "Hyderabad, India | 6309545434 | vrishwithreddy@gmail.com",
    pageWidth / 2,
    18,
    { align: "center" }
  );
  doc.text(
    "linkedIn: www.linkedin.com/in/rishwith-reddy-vudem",
    pageWidth / 2,
    22,
    { align: "center" }
  );

  // --- LAYOUT CONSTANTS & HELPERS ---
  let yPos = 35;

  const addSectionHeader = (title: string) => {
    // Spacer before section
    yPos += 3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0); // Solid black section titles like the original
    doc.text(title.toUpperCase(), leftMargin, yPos);
    
    yPos += 4.5;
  };

  // --- SECTION: PERSONAL SUMMARY ---
  addSectionHeader("Personal Summary");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(30, 30, 30); // Charcoal for high-contrast crisp text
  
  const summaryText = 
    "B.Tech Computer Science Engineering student specializing in Blockchain Technology with hands-on experience in frontend development and foundational knowledge of backend systems and databases. Proficient in building responsive and scalable web applications using modern technologies. Strong problem-solving abilities with a focus on developing full-stack solutions through practical implementation.";
  
  const wrappedSummary = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(wrappedSummary, leftMargin, yPos);
  yPos += (wrappedSummary.length * 4.2) + 3;

  // --- SECTION: EDUCATION ---
  addSectionHeader("Education");
  
  // 1. B.Tech Computer Science Engineering (Blockchain Technology)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(0, 0, 0);
  doc.text("B.Tech in Computer Science Engineering (Blockchain Technology)", leftMargin, yPos);
  yPos += 4;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(30, 30, 30);
  doc.text("Malla Reddy University, Hyderabad | 2024–2028 | CGPA: 9.12", leftMargin, yPos);
  yPos += 4.5;

  // 2. Intermediate (PCM)
  doc.setFont("helvetica", "bold");
  doc.text("Intermediate (PCM)", leftMargin, yPos);
  const offset1 = doc.getTextWidth("Intermediate (PCM)");
  doc.setFont("helvetica", "normal");
  doc.text(" Alphores Junior College, Alwal | 2024 | Percentage: 97.3%", leftMargin + offset1, yPos);
  yPos += 4.5;

  // 3. SSC - State Board
  doc.setFont("helvetica", "bold");
  doc.text("SSC – State Board", leftMargin, yPos);
  const offset2 = doc.getTextWidth("SSC – State Board");
  doc.setFont("helvetica", "normal");
  doc.text(" Meridian High School, Siddipet | 2022 | Percentage: 95%", leftMargin + offset2, yPos);
  yPos += 6.5;

  // --- SECTION: SKILLS ---
  addSectionHeader("Skills");
  doc.setFontSize(9.5);
  doc.setTextColor(30, 30, 30);

  const skills = [
    { label: "Programming Languages", val: "Python, C++, Java" },
    { label: "Frontend Technologies", val: "HTML5, CSS3, JavaScript, React.js" },
    { label: "Database", val: "SQL" },
    { label: "Tools & Platforms", val: "Git, GitHub, VS Code" },
    { label: "Soft Skills", val: "Analytical Thinking, Team Collaboration, Adaptability, Time Management" }
  ];

  skills.forEach((skill) => {
    doc.setFont("helvetica", "bold");
    doc.text(`${skill.label}: `, leftMargin, yPos);
    
    const labelWidth = doc.getTextWidth(`${skill.label}: `);
    doc.setFont("helvetica", "normal");
    doc.text(skill.val, leftMargin + labelWidth, yPos);
    yPos += 4.5;
  });
  yPos += 2.5;

  // --- SECTION: PROJECTS ---
  addSectionHeader("Projects");

  const projects = [
    {
      title: "E-Commerce Web Application",
      desc: [
        "Developed a responsive and user-friendly interface improving user experience",
        "Implemented product listings, navigation, and cart UI components"
      ]
    },
    {
      title: "Community Management System",
      desc: [
        "Built a fully functional system to manage users and community interactions",
        "Designed efficient data flow and structured user operations"
      ]
    },
    {
      title: "Chain Ticket (Blockchain-Based Ticketing System)",
      desc: [
        "Designed a decentralized ticketing concept using blockchain principles",
        "Implemented core logic for ticket generation and validation (demo version)"
      ]
    }
  ];

  projects.forEach((proj) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(0, 0, 0);
    doc.text(proj.title, leftMargin, yPos);
    
    yPos += 4;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(30, 30, 30);

    proj.desc.forEach((bullet) => {
      // Elegant bullet list using standard bull character representation
      doc.text("•", leftMargin + 1, yPos);
      doc.text(bullet, leftMargin + 5, yPos);
      yPos += 4.2;
    });

    yPos += 1.5;
  });
  yPos += 1;

  // --- SECTION: CERTIFICATIONS ---
  addSectionHeader("Certifications");
  doc.setFontSize(9.5);
  doc.setTextColor(30, 30, 30);

  const certifications = [
    "NPTEL – Software Engineering (IIT Kharagpur), 2025",
    "Introduction to Generative AI – Google Cloud (Simplilearn), 2025",
    "Prompt Engineering – Infosys Springboard, 2026",
    "Cisco Networking Academy – Data Analytics Essentials, 2026"
  ];

  certifications.forEach((cert) => {
    doc.text(cert, leftMargin, yPos);
    yPos += 4.5;
  });

  // --- SAVE DOCUMENT ---
  doc.save("Vudem_Rishwith_Reddy_Resume.pdf");
};
