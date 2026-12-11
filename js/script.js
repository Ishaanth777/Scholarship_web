/* ==========================================================================
   SECTION 1: REALISTIC ST SCHOLARSHIP SCHEMES DATA (JSON-ready Array)
   ========================================================================== */
const SCHEMES = [
  {
    id: "post-matric-st",
    categoryTag: "Central + State • MoTA / NSP",
    name: "Post-Matric Scholarship for ST Students (MoTA / NSP)",
    provider: "Ministry of Tribal Affairs (Central + State)",
    benefit: "Full tuition fee + ₹230 to ₹1,200/month maintenance",
    deadline: "31 October 2026",
    maxIncome: 250000,
    minMarks: 0,
    allowedLevels: ["UG", "PG", "Diploma"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)",
      "College Bonafide Certificate"
    ],
    summary: "Main scholarship for ST students studying after Class 10 in college, diploma, or degree courses."
  },
  {
    id: "top-class-st",
    categoryTag: "National Merit • MoTA",
    name: "Top Class Education Scheme for ST Students",
    provider: "Ministry of Tribal Affairs",
    benefit: "Tuition up to ₹2,00,000/year + ₹3,000/month living + ₹5,000 books",
    deadline: "15 November 2026",
    maxIncome: 600000,
    minMarks: 60,
    allowedLevels: ["UG", "PG"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "College Admission Letter",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "For ST students with good marks pursuing UG or PG professional/degree courses."
  },
  {
    id: "state-tribal-merit",
    categoryTag: "State / e-Kalyan",
    name: "State Tribal Merit & Hostel Support (e-Kalyan / State ST)",
    provider: "State Tribal Welfare Department",
    benefit: "₹15,000/year + Hostel mess support",
    deadline: "30 November 2026",
    maxIncome: 250000,
    minMarks: 55,
    allowedLevels: ["School", "Diploma", "UG"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "State Domicile Certificate",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "State-level scholarship & hostel help for ST students with 55%+ marks."
  },
  {
    id: "pre-matric-st",
    categoryTag: "School Support • Class 9–10",
    name: "Pre-Matric Scholarship for ST Students (Class 9 & 10)",
    provider: "Ministry of Tribal Affairs",
    benefit: "₹3,500 to ₹7,000/year + book allowance",
    deadline: "30 September 2026",
    maxIncome: 250000,
    minMarks: 0,
    allowedLevels: ["School"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Valid Income Certificate",
      "School Bonafide Certificate",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "Supports ST school students in Class 9 and 10 so they do not drop out."
  },
  {
    id: "nfst-fellowship",
    categoryTag: "Research Fellowship • PG / PhD",
    name: "National Fellowship for ST Students (NFST)",
    provider: "Ministry of Tribal Affairs",
    benefit: "₹37,000 to ₹42,000/month + ₹10,000–₹20,500/year grant",
    deadline: "15 December 2026",
    maxIncome: 800000,
    minMarks: 55,
    allowedLevels: ["PG"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Previous Exam Marksheet",
      "PG / Research Admission Proof",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "High-value monthly fellowship for ST students doing Master's research, MPhil, or PhD."
  },
  {
    id: "tribal-skill-grant",
    categoryTag: "Skill & Technical Grant",
    name: "Low-Income Tribal Technical & Skill Grant",
    provider: "Tribal Education Trust",
    benefit: "₹12,000/year exam & tool kit support",
    deadline: "20 November 2026",
    maxIncome: 150000,
    minMarks: 50,
    allowedLevels: ["Diploma", "UG"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "Extra help for very low-income ST families (up to ₹1.5 Lakh/year)."
  },
  {
    id: "national-overseas-st",
    categoryTag: "Overseas Study • MoTA",
    name: "National Overseas Scholarship for ST Students",
    provider: "Ministry of Tribal Affairs",
    benefit: "Full tuition + $15,400/yr (USA) or £9,900/yr (UK) living + airfare for Master's/PhD abroad",
    deadline: "Opens yearly – check official portal",
    maxIncome: 600000,
    minMarks: 55,
    allowedLevels: ["PG"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "College Admission Letter",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "For ST students going abroad for Master's or PhD (20 seats/year; min 55% marks, waived for top-1000 QS universities)."
  },
  {
    id: "ongc-sc-st",
    categoryTag: "Corporate • ONGC Foundation",
    name: "ONGC Scholarship for SC/ST Students",
    provider: "ONGC Foundation",
    benefit: "₹48,000/year for Engineering, MBBS, MBA or Geoscience courses",
    deadline: "Opens yearly – check official portal",
    maxIncome: 450000,
    minMarks: 60,
    allowedLevels: ["UG", "PG"],
    requiredDocs: [
      "Student Passport Photo",
      "ST Caste Certificate",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "College Admission Letter",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "For 1st-year regular students in Engineering, MBBS, MBA, or Master's in Geology/Geophysics (50% seats for girls)."
  },
  {
    id: "central-sector-merit",
    categoryTag: "Central Merit • Ministry of Education",
    name: "Central Sector Scholarship for College & University Students",
    provider: "Department of Higher Education, Ministry of Education",
    benefit: "₹12,000/year (UG) • ₹20,000/year (PG)",
    deadline: "31 December 2026",
    maxIncome: 450000,
    minMarks: 80,
    allowedLevels: ["UG", "PG"],
    requiredDocs: [
      "Student Passport Photo",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "College Bonafide Certificate",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "Merit-based, open to all categories. Official rule is above 80th percentile in Class 12 (approximated here as 80% marks)."
  },
  {
    id: "hdfc-parivartan-ecss",
    categoryTag: "Private / CSR • HDFC Bank",
    name: "HDFC Bank Parivartan ECS Scholarship (Educational Crisis Support)",
    provider: "HDFC Bank Parivartan",
    benefit: "₹15,000 – ₹75,000/year depending on course level",
    deadline: "15 December 2026",
    maxIncome: 250000,
    minMarks: 55,
    allowedLevels: ["School", "Diploma", "UG", "PG"],
    requiredDocs: [
      "Student Passport Photo",
      "Valid Income Certificate",
      "Previous Exam Marksheet",
      "College Bonafide Certificate",
      "Aadhaar Card",
      "Bank Passbook (Aadhaar seeded)"
    ],
    summary: "For students facing a family financial crisis (at risk of dropping out); open to all categories."
  }
];

/* Master guide for necessary documents across tribal scholarships */
const ESSENTIAL_DOCUMENTS = [
  {
    icon: "🪪",
    title: "ST Caste / Tribe Certificate",
    tip: "Signed by Tehsildar / SDO / Revenue Officer with clear seal & certificate number."
  },
  {
    icon: "📄",
    title: "Valid Family Income Certificate",
    tip: "Must be issued within the last 6 months showing total annual family income."
  },
  {
    icon: "📊",
    title: "Previous Exam Marksheet",
    tip: "Clear copy of last passed class marksheet with percentage and roll number."
  },
  {
    icon: "🆔",
    title: "Aadhaar Card",
    tip: "Name and date of birth must match your school marksheet exactly."
  },
  {
    icon: "🏦",
    title: "Bank Passbook (Aadhaar / NPCI Seeded)",
    tip: "Student's own active bank account linked with Aadhaar for DBT payment."
  },
  {
    icon: "🏫",
    title: "Bonafide / Admission Proof",
    tip: "Signed by your current school/college Principal with fee structure receipt."
  },
  {
    icon: "🤳",
    title: "Student Passport Photo",
    tip: "Upload once in your Profile page — it is reused automatically for your forms!"
  }
];

/* ==========================================================================
   SECTION 2: MULTILINGUAL DICTIONARY (EN / HI / SANTALI / GONDI / BHILI / TAMIL / KURUKH / MUNDARI)
   ========================================================================== */
const TRANSLATIONS = {
  en: {
    appName: "Tribal Scholar",
    savedLocally: "Saved on device",
    logoutBtn: "Logout",
    navHome: "Home",
    navScholarships: "All Schemes",
    navProfile: "Profile",
    navEligible: "Eligibility",
    navDocs: "Documents",
    navTrack: "Track",
    listenBtn: "Listen",
    stopBtn: "Stop",
    loginTitle: "Tribal Scholar Portal",
    loginSubtitle: "One simple place for ST student scholarships across India.",
    demoBannerText: "Want to test quickly? Try Demo Student (ST, ₹2L income, 75%, UG).",
    demoLoginBtn: "Demo Login (1-Click)",
    tabMobileOtp: "Mobile + OTP",
    tabPassword: "Username + Password",
    mobileLabel: "Mobile Number (10 digits)",
    enterOtpLabel: "Enter 4-digit OTP",
    getOtpBtn: "Send OTP",
    verifyLoginBtn: "Verify & Login",
    usernameLabel: "Mobile Number or Email",
    passwordLabel: "Password",
    loginBtn: "Login",
    newStudentLink: "New Student? Register here →",
    registerHeading: "Create Student Account",
    registerSub: "Takes 30 seconds. Create your account once.",
    fullNameLabel: "Full Name",
    createPassLabel: "Create Password",
    confirmPassLabel: "Confirm Password",
    registerSubmitBtn: "Create Account & Start",
    alreadyHaveAccount: "Already registered? Back to Login",
    privacyNote: "Your data stays on this device. Works even on slow internet.",
    helloWord: "Hello",
    welcomeBack: "Welcome",
    dashEncouragement: "Let us find scholarships made for you, step by step.",
    whatNext: "What would you like to do?",
    cardProfileTitle: "My Profile",
    cardProfileDesc: "Fill your details once. No need to type again.",
    cardEligibleTitle: "Check Eligibility",
    cardEligibleDesc: "See schemes you qualify for and clear reasons why.",
    cardTrackTitle: "Track Application",
    cardTrackDesc: "Follow your form from submission to bank payment.",
    cardAllSchemesTitle: "All Tribal (ST) Scholarships",
    cardAllSchemesDesc: "Explore every current scholarship in a slide-down view with eligibility criteria & required documents.",
    exploreSchemesBtn: "Explore All →",
    allSchemesTitle: "All Tribal (ST) Scholarships",
    allSchemesSub: "Tap any scholarship card to slide down its full eligibility criteria and necessary documents.",
    necessaryDocsGuideTitle: "📂 Necessary Documents Needed for ST Scholarship Applications",
    necessaryDocsGuideSub: "Keep these 7 documents ready in your phone before applying so your form is approved smoothly.",
    studentPhotoTitle: "Student Passport Photo",
    studentPhotoHint: "Clear face photo (JPG/PNG). Saved safely on your device and auto-attached to applications.",
    uploadPhotoBtn: "Upload Photo",
    useDemoPhotoBtn: "Use Sample Avatar",
    removePhotoBtn: "Remove",
    howItWorksTitle: "How it works (4 easy steps)",
    step1Short: "Save Profile",
    step1Desc: "Enter marks, income & ST details once.",
    step2Short: "See Matches",
    step2Desc: "Know why you pass or fail each rule.",
    step3Short: "Check Docs",
    step3Desc: "Avoid rejection before uploading.",
    step4Short: "Apply & Track",
    step4Desc: "Track until money reaches bank.",
    profileTitle: "My One-Time Profile",
    profileSubtitle: "Fill this once. We use it to find all scholarships for you.",
    stateLabel: "Home State *",
    categoryLabel: "Category *",
    categoryHelp: "These schemes are specially for ST students.",
    incomeLabel: "Annual Family Income (₹ per year) *",
    incomeHelp: "Check your latest Income Certificate. Example: 200000 means ₹2 Lakh.",
    marksLabel: "Previous Class / Exam Marks (%) *",
    courseLabel: "Current Course Level *",
    bankTitle: "Bank Details (Optional now)",
    bankSub: "Needed later so scholarship money goes straight to your account.",
    bankNameLabel: "Bank Name",
    bankAccLabel: "Account Number",
    ifscLabel: "IFSC Code",
    aadhaarSeedLabel: "My Aadhaar is linked to this bank account",
    saveProfileBtn: "💾 Save Profile & Check Eligibility",
    backHomeBtn: "Back to Home",
    eligTitle: "Your Scholarship Matches",
    eligSubtitle: "Based on your saved profile, here is what you qualify for — and why.",
    tabEligible: "Eligible",
    tabNotEligible: "Not Eligible",
    tabAll: "All",
    docsTitle: "Document Readiness Checker",
    docsSubtitle: "Tick the papers you have ready. We warn you about common mistakes before you apply.",
    docsProgressLabel: "Document Readiness",
    commonMistakesTitle: "Why forms often get rejected (Check these!)",
    mistake1: "Old Income Certificate: Must be issued within the last 6 months.",
    mistake2: "Name Mismatch: Spelling on Aadhaar, Marksheet, and Bank Passbook must match.",
    mistake3: "Blurry Photo: Take photo in daylight on a flat table so text is clear.",
    mistake4: "Bank Aadhaar Link: Ask your bank for NPCI / Aadhaar seeding so payment succeeds.",
    readyStartAppBtn: "I’m ready – Start Application",
    backSchemesBtn: "Back to Schemes",
    applyTitle: "Confirm & Submit Application",
    applySubtitle: "Your profile details are already filled. Attach your documents and submit once.",
    uploadDocsTitle: "Attach Documents (Simple Upload Check)",
    uploadDocsHint: "Select a file from your phone, or tap 'Use Sample Doc' for quick demo.",
    applyConfirmLabel: "I confirm that my details and documents are true. Submit my application.",
    submitAppBtn: "Submit Application",
    backDocsBtn: "Back to Checklist",
    trackerTitle: "Application Status Tracker",
    trackerSubtitle: "See every step clearly until money reaches your bank account.",
    notifyTitle: "Notify me on status change",
    notifyDesc: "Get instant alert when an officer reviews or approves your form.",
    helpBtnText: "Help",
    helpTitle: "Student Help Desk",
    helpSubtitle: "Simple answers in your language",
    chooseLangLabel: "Language:",
    tapQuestion: "Tap a question to get an answer:",
    askBtn: "Ask"
  },
  hi: {
    appName: "जनजातीय छात्र पोर्टल",
    savedLocally: "फोन में सुरक्षित",
    logoutBtn: "लॉगआउट",
    navHome: "होम",
    navScholarships: "सभी योजनाएँ",
    navProfile: "प्रोफ़ाइल",
    navEligible: "पात्रता",
    navDocs: "दस्तावेज़",
    navTrack: "स्टेटस",
    listenBtn: "सुनें",
    stopBtn: "रोकें",
    loginTitle: "आदिवासी छात्रवृत्ति पोर्टल",
    loginSubtitle: "ST छात्रों की सभी छात्रवृत्तियों के लिए एक आसान वेबसाइट।",
    demoBannerText: "जल्दी देखना चाहते हैं? डेमो छात्र लॉगिन आज़माएँ (ST, ₹2 लाख आय, 75%, UG)।",
    demoLoginBtn: "डेमो लॉगिन (1 क्लिक)",
    tabMobileOtp: "मोबाइल + OTP",
    tabPassword: "यूज़रनेम + पासवर्ड",
    mobileLabel: "मोबाइल नंबर (10 अंक)",
    enterOtpLabel: "4 अंकों का OTP लिखें",
    getOtpBtn: "OTP भेजें",
    verifyLoginBtn: "सत्यापित करें और लॉगिन करें",
    usernameLabel: "मोबाइल नंबर या ईमेल",
    passwordLabel: "पासवर्ड",
    loginBtn: "लॉगिन करें",
    newStudentLink: "नए छात्र हैं? यहाँ रजिस्टर करें →",
    registerHeading: "नया छात्र खाता बनाएँ",
    registerSub: "सिर्फ 30 सेकंड लगेंगे। एक बार खाता बनाएँ।",
    fullNameLabel: "पूरा नाम",
    createPassLabel: "नया पासवर्ड बनाएँ",
    confirmPassLabel: "पासवर्ड दोबारा लिखें",
    registerSubmitBtn: "खाता बनाएँ और शुरू करें",
    alreadyHaveAccount: "पहले से खाता है? लॉगिन पर जाएँ",
    privacyNote: "आपका डेटा आपके इसी फोन में सुरक्षित रहता है। धीमे इंटरनेट पर भी चलता है।",
    helloWord: "नमस्ते",
    welcomeBack: "स्वागत है",
    dashEncouragement: "आइए, आपके लिए सही छात्रवृत्ति आसान कदमों में खोजें।",
    whatNext: "आप आगे क्या करना चाहते हैं?",
    cardProfileTitle: "मेरी प्रोफ़ाइल",
    cardProfileDesc: "अपनी जानकारी एक बार भरें। बार-बार लिखने की ज़रूरत नहीं।",
    cardEligibleTitle: "पात्रता जाँचें",
    cardEligibleDesc: "देखें कि आप किन योजनाओं के लिए योग्य हैं और क्यों।",
    cardTrackTitle: "आवेदन ट्रैक करें",
    cardTrackDesc: "फॉर्म जमा होने से बैंक में पैसे आने तक की स्थिति देखें।",
    cardAllSchemesTitle: "सभी आदिवासी (ST) छात्रवृत्ति योजनाएँ",
    cardAllSchemesDesc: "पात्रता नियम और ज़रूरी कागज़ात स्लाइड-डाउन कार्ड में देखें।",
    exploreSchemesBtn: "सभी देखें →",
    allSchemesTitle: "सभी वर्तमान ST छात्रवृत्ति योजनाएँ",
    allSchemesSub: "पूरी पात्रता शर्तें और ज़रूरी कागज़ देखने के लिए किसी भी कार्ड पर टैप करें।",
    necessaryDocsGuideTitle: "📂 छात्रवृत्ति आवेदन के लिए ज़रूरी दस्तावेज़",
    necessaryDocsGuideSub: "आवेदन करने से पहले ये 7 ज़रूरी कागज़ तैयार रखें।",
    studentPhotoTitle: "छात्र की पासपोर्ट फोटो",
    studentPhotoHint: "साफ चेहरा वाली फोटो (JPG/PNG) अपलोड करें। आपके फोन में सुरक्षित रहेगी।",
    uploadPhotoBtn: "फोटो अपलोड करें",
    useDemoPhotoBtn: "सैंपल फोटो चुनें",
    removePhotoBtn: "हटाएँ",
    howItWorksTitle: "यह कैसे काम करता है (4 आसान कदम)",
    step1Short: "प्रोफ़ाइल सहेजें",
    step1Desc: "अंक, आय और ST जानकारी भरें।",
    step2Short: "योजना देखें",
    step2Desc: "हर नियम में पास या फेल का कारण जानें।",
    step3Short: "कागज़ जाँचें",
    step3Desc: "अपलोड से पहले गलती सुधारें।",
    step4Short: "आवेदन व ट्रैक",
    step4Desc: "बैंक भुगतान तक स्टेटस देखें।",
    profileTitle: "मेरी एक-बार की प्रोफ़ाइल",
    profileSubtitle: "इसे एक बार भरें। इसी से हम आपकी सभी छात्रवृत्तियाँ खोजेंगे।",
    stateLabel: "राज्य *",
    categoryLabel: "वर्ग (Category) *",
    categoryHelp: "ये योजनाएँ विशेष रूप से ST (अनुसूचित जनजाति) छात्रों के लिए हैं।",
    incomeLabel: "परिवार की वार्षिक आय (₹ प्रति वर्ष) *",
    incomeHelp: "अपना नया आय प्रमाणपत्र देखें। उदाहरण: 200000 मतलब ₹2 लाख।",
    marksLabel: "पिछली कक्षा के अंक (%) *",
    courseLabel: "वर्तमान पढ़ाई का स्तर *",
    bankTitle: "बैंक विवरण (अभी वैकल्पिक)",
    bankSub: "पैसे सीधे आपके बैंक खाते में आने के लिए ज़रूरी है।",
    bankNameLabel: "बैंक का नाम",
    bankAccLabel: "खाता संख्या",
    ifscLabel: "IFSC कोड",
    aadhaarSeedLabel: "मेरा आधार इस बैंक खाते से जुड़ा है",
    saveProfileBtn: "💾 प्रोफ़ाइल सहेजें और पात्रता देखें",
    backHomeBtn: "होम पर जाएँ",
    eligTitle: "आपके लिए छात्रवृत्ति योजनाएँ",
    eligSubtitle: "आपकी प्रोफ़ाइल के अनुसार देखें कि कौन सी योजना मिलेगी और क्यों।",
    tabEligible: "योग्य",
    tabNotEligible: "अयोग्य",
    tabAll: "सभी",
    docsTitle: "दस्तावेज़ जाँच सूची",
    docsSubtitle: "जो कागज़ आपके पास हैं उन पर टिक करें। आवेदन से पहले आम गलतियाँ समझें।",
    docsProgressLabel: "दस्तावेज़ तैयारी",
    commonMistakesTitle: "आवेदन क्यों रद्द होते हैं? (इन्हें ज़रूर जाँचें)",
    mistake1: "पुराना आय प्रमाणपत्र: पिछले 6 महीनों के अंदर बना होना चाहिए।",
    mistake2: "नाम में अंतर: आधार, मार्कशीट और बैंक पासबुक में नाम एक जैसा हो।",
    mistake3: "धुंधली फोटो: दिन की रोशनी में साफ फोटो खींचें।",
    mistake4: "बैंक-आधार लिंक: बैंक में जाकर आधार/NPCI लिंक पक्का करवाएँ।",
    readyStartAppBtn: "मैं तैयार हूँ – आवेदन शुरू करें",
    backSchemesBtn: "योजनाओं पर वापस जाएँ",
    applyTitle: "विवरण जाँचें और आवेदन भेजें",
    applySubtitle: "आपकी प्रोफ़ाइल पहले से भरी है। बस कागज़ जोड़ें और जमा करें।",
    uploadDocsTitle: "दस्तावेज़ अपलोड करें",
    uploadDocsHint: "फोन से फाइल चुनें या डेमो के लिए 'सैंपल जोड़ें' दबाएँ।",
    applyConfirmLabel: "मैं पुष्टि करता/करती हूँ कि मेरी सभी जानकारी और कागज़ सही हैं।",
    submitAppBtn: "आवेदन जमा करें",
    backDocsBtn: "जाँच सूची पर वापस जाएँ",
    trackerTitle: "आवेदन स्टेटस ट्रैकर",
    trackerSubtitle: "बैंक में पैसे आने तक हर चरण की साफ जानकारी देखें।",
    notifyTitle: "स्टेटस बदलने पर सूचना दें",
    notifyDesc: "अधिकारी द्वारा जांच या स्वीकृति होने पर तुरंत अलर्ट पाएँ।",
    helpBtnText: "मदद",
    helpTitle: "छात्र सहायता केंद्र",
    helpSubtitle: "आपकी भाषा में सरल उत्तर",
    chooseLangLabel: "भाषा चुनें:",
    tapQuestion: "उत्तर देखने के लिए सवाल पर टैप करें:",
    askBtn: "पूछें"
  },
  sat: {
    appName: "ᱥᱟᱱᱛᱟᱲᱤ ᱥᱠᱚᱞᱟᱨ (Tribal Scholar)",
    savedLocally: "ᱰᱤᱵᱷᱟᱭᱤᱥ ᱨᱮ ᱥᱟᱧᱪᱟᱣ",
    logoutBtn: "ᱞᱚᱜᱽᱟᱣᱩᱴ",
    navHome: "ᱚᱲᱟᱜ (Home)",
    navScholarships: "ᱥᱟᱱᱟᱢ ᱥᱠᱤᱢ",
    navProfile: "ᱯᱨᱚᱯᱷᱟᱭᱤᱞ",
    navEligible: "ᱡᱚᱜᱽᱭᱚᱛᱟ",
    navDocs: "ᱠᱟᱜᱚᱡᱽ",
    navTrack: "ᱴᱨᱮᱠ",
    listenBtn: "ᱟᱸᱡᱚᱢ ᱢᱮ (Listen)",
    stopBtn: "ᱛᱤᱸᱜᱩᱭ ᱢᱮ",
    loginTitle: "ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱥᱠᱚᱞᱟᱨᱥᱤᱯ ᱯᱚᱨᱴᱟᱞ",
    loginSubtitle: "ST ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱥᱟᱱᱟᱢ ᱥᱠᱚᱞᱟᱨᱥᱤᱯ ᱢᱤᱫ ᱴᱷᱮᱱ।",
    demoBannerText: "ᱞᱚᱜᱚᱱ ᱧᱮᱞ ᱞᱟᱹᱜᱤᱫ Demo Login ᱚᱛᱟᱭ ᱢᱮ (ST, ₹2L, 75%, UG)।",
    demoLoginBtn: "ᱰᱮᱢᱚ ᱞᱚᱜᱤᱱ (Demo Login)",
    tabMobileOtp: "ᱢᱚᱵᱟᱭᱤᱞ + OTP",
    tabPassword: "ᱧᱩᱛᱩᱢ + ᱯᱟᱥᱣᱟᱨᱰ",
    mobileLabel: "ᱢᱚᱵᱟᱭᱤᱞ ᱱᱚᱢᱵᱚᱨ (10 ᱟᱸᱠ)",
    enterOtpLabel: "4 ᱟᱸᱠ ᱨᱮᱱᱟᱜ OTP ᱚᱞ ᱢᱮ",
    getOtpBtn: "OTP ᱵᱷᱮᱡᱟᱭ ᱢᱮ",
    verifyLoginBtn: "ᱞᱚᱜᱤᱱ ᱢᱮ",
    usernameLabel: "ᱢᱚᱵᱟᱭᱤᱞ ᱥᱮ ᱤᱢᱮᱞ",
    passwordLabel: "ᱯᱟᱥᱣᱟᱨᱰ",
    loginBtn: "ᱞᱚᱜᱤᱱ",
    newStudentLink: "ᱱᱟᱣᱟ ᱯᱟᱹᱴᱷᱩᱣᱟᱹ? ᱱᱚᱸᱰᱮ ᱨᱮᱡᱤᱥᱴᱟᱨ ᱢᱮ →",
    registerHeading: "ᱱᱟᱣᱟ ᱮᱠᱟᱣᱩᱱᱴ ᱵᱮᱱᱟᱣ ᱢᱮ",
    registerSub: "ᱢᱤᱫ ᱫᱷᱟᱣ ᱜᱮ ᱵᱮᱱᱟᱣ ᱢᱮ।",
    fullNameLabel: "ᱯᱩᱨᱟᱹ ᱧᱩᱛᱩᱢ",
    createPassLabel: "ᱯᱟᱥᱣᱟᱨᱰ ᱵᱮᱱᱟᱣ ᱢᱮ",
    confirmPassLabel: "ᱯᱟᱥᱣᱟᱨᱰ ᱫᱚᱦᱲᱟ ᱚᱞ ᱢᱮ",
    registerSubmitBtn: "ᱮᱠᱟᱣᱩᱱᱴ ᱵᱮᱱᱟᱣ ᱢᱮ",
    alreadyHaveAccount: "ᱞᱚᱜᱤᱱ ᱥᱮᱱᱚᱜ ᱢᱮ",
    privacyNote: "ᱟᱢᱟᱜ ᱰᱮᱴᱟ ᱱᱚᱶᱟ ᱯᱷᱚᱱ ᱨᱮᱜᱮ ᱛᱟᱦᱮᱸᱱᱟ।",
    helloWord: "ᱡᱚᱦᱟᱨ",
    welcomeBack: "ᱡᱚᱦᱟᱨ (Welcome)",
    dashEncouragement: "ᱟᱢ ᱞᱟᱹᱜᱤᱫ ᱥᱠᱚᱞᱟᱨᱥᱤᱯ ᱟᱞᱜᱟ ᱛᱮ ᱧᱟᱢ ᱢᱮ।",
    whatNext: "ᱪᱮᱫ ᱮᱢ ᱠᱟᱹᱢᱤᱭᱟ?",
    cardProfileTitle: "ᱤᱧᱟᱜ ᱯᱨᱚᱯᱷᱟᱭᱤᱞ",
    cardProfileDesc: "ᱢᱤᱫ ᱫᱷᱟᱣ ᱜᱮ ᱯᱩᱨᱟᱹᱣ ᱢᱮ।",
    cardEligibleTitle: "ᱡᱚᱜᱽᱭᱚᱛᱟ ᱧᱮᱞ ᱢᱮ",
    cardEligibleDesc: "ᱚᱠᱟ ᱥᱠᱤᱢ ᱧᱟᱢᱚᱜᱼᱟ ᱟᱨ ᱪᱮᱫᱟᱜ, ᱧᱮᱞ ᱢᱮ।",
    cardTrackTitle: "ᱟᱨᱫᱟᱥ ᱴᱨᱮᱠ ᱢᱮ",
    cardTrackDesc: "ᱵᱮᱸᱠ ᱴᱟᱠᱟ ᱦᱤᱡᱩᱜ ᱫᱷᱟᱹᱵᱤᱡ ᱧᱮᱞ ᱢᱮ।",
    cardAllSchemesTitle: "ᱥᱟᱱᱟᱢ ST ᱥᱠᱚᱞᱟᱨᱥᱤᱯ",
    cardAllSchemesDesc: "ᱡᱚᱜᱽᱭᱚᱛᱟ ᱱᱤᱭᱚᱢ ᱟᱨ ᱞᱟᱹᱠᱛᱤᱭᱟᱱ ᱠᱟᱜᱚᱡᱽ ᱧᱮᱞ ᱢᱮ।",
    exploreSchemesBtn: "ᱥᱟᱱᱟᱢ ᱧᱮᱞ ᱢᱮ →",
    allSchemesTitle: "ᱥᱟᱱᱟᱢ ᱱᱟᱣᱟ ST ᱥᱠᱚᱞᱟᱨᱥᱤᱯ",
    allSchemesSub: "ᱱᱤᱭᱚᱢ ᱟᱨ ᱠᱟᱜᱚᱡᱽ ᱧᱮᱞ ᱞᱟᱹᱜᱤᱫ ᱠᱟᱨᱰ ᱨᱮ ᱚᱛᱟᱭ ᱢᱮ।",
    necessaryDocsGuideTitle: "📂 ᱞᱟᱹᱠᱛᱤᱭᱟᱱ ᱠᱟᱜᱚᱡᱽ ᱠᱚ",
    necessaryDocsGuideSub: "ᱟᱨᱫᱟᱥ ᱞᱟᱦᱟ ᱨᱮ ᱱᱚᱶᱟ 7 ᱠᱟᱜᱚᱡᱽ ᱛᱮᱭᱟᱨ ᱫᱚᱦᱚᱭ ᱢᱮ।",
    studentPhotoTitle: "ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱯᱷᱚᱴᱚ",
    studentPhotoHint: "ᱥᱟᱯᱷᱟ ᱯᱷᱚᱴᱚ ᱟᱯᱞᱚᱰ ᱢᱮ।",
    uploadPhotoBtn: "ᱯᱷᱚᱴᱚ ᱟᱯᱞᱚᱰ",
    useDemoPhotoBtn: "ᱥᱮᱢᱯᱟᱞ ᱯᱷᱚᱴᱚ",
    removePhotoBtn: "ᱚᱪᱚᱜᱽ ᱢᱮ",
    howItWorksTitle: "ᱱᱚᱶᱟ ᱪᱮᱫ ᱞᱮᱠᱟ ᱠᱟᱹᱢᱤᱭᱟ (4 ᱛᱷᱚᱠ)",
    step1Short: "ᱯᱨᱚᱯᱷᱟᱭᱤᱞ",
    step1Desc: "ᱱᱚᱢᱵᱚᱨ ᱟᱨ ᱟᱭ ᱚᱞ ᱢᱮ।",
    step2Short: "ᱥᱠᱤᱢ ᱧᱮᱞ",
    step2Desc: "ᱪᱮᱫᱟᱜ ᱧᱟᱢᱚᱜᱼᱟ ᱵᱟᱰᱟᱭ ᱢᱮ।",
    step3Short: "ᱠᱟᱜᱚᱡᱽ ᱡᱟᱸᱪ",
    step3Desc: "ᱟᱯᱞᱚᱰ ᱞᱟᱦᱟ ᱨᱮ ᱧᱮᱞ ᱢᱮ।",
    step4Short: "ᱟᱨᱫᱟᱥ ᱟᱨ ᱴᱨᱮᱠ",
    step4Desc: "ᱴᱟᱠᱟ ᱦᱤᱡᱩᱜ ᱫᱷᱟᱹᱵᱤᱡ ᱧᱮᱞ ᱢᱮ।",
    profileTitle: "ᱤᱧᱟᱜ ᱯᱨᱚᱯᱷᱟᱭᱤᱞ (Profile)",
    profileSubtitle: "ᱢᱤᱫ ᱫᱷᱟᱣ ᱚᱞ ᱢᱮ, ᱥᱟᱱᱟᱢ ᱥᱠᱚᱞᱟᱨᱥᱤᱯ ᱞᱟᱹᱜᱤᱫ।",
    stateLabel: "ᱯᱚᱱᱚᱛ (State) *",
    categoryLabel: "ᱡᱟᱹᱛᱤ (Category) *",
    categoryHelp: "ᱱᱚᱶᱟ ᱥᱠᱤᱢ ᱫᱚ ST ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱠᱟᱱᱟ।",
    incomeLabel: "ᱜᱷᱟᱨᱚᱸᱡᱽ ᱥᱮᱨᱢᱟ ᱟᱭ (₹) *",
    incomeHelp: "ᱱᱟᱣᱟ ᱟᱭ ᱠᱟᱜᱚᱡᱽ ᱧᱮᱞ ᱢᱮ।",
    marksLabel: "ᱞᱟᱦᱟ ᱠᱞᱟᱥ ᱨᱮᱱᱟᱜ ᱱᱚᱢᱵᱚᱨ (%) *",
    courseLabel: "ᱱᱤᱛᱚᱜ ᱯᱟᱲᱦᱟᱣ ᱛᱷᱚᱠ *",
    bankTitle: "ᱵᱮᱸᱠ ᱵᱤᱵᱽᱨᱚᱱ (Bank Details)",
    bankSub: "ᱥᱠᱚᱞᱟᱨᱥᱤᱯ ᱴᱟᱠᱟ ᱵᱮᱸᱠ ᱨᱮ ᱦᱤᱡᱩᱜ ᱞᱟᱹᱜᱤᱫ।",
    bankNameLabel: "ᱵᱮᱸᱠ ᱧᱩᱛᱩᱢ",
    bankAccLabel: "ᱮᱠᱟᱣᱩᱱᱴ ᱱᱚᱢᱵᱚᱨ",
    ifscLabel: "IFSC ᱠᱚᱰ",
    aadhaarSeedLabel: "ᱟᱫᱷᱟᱨ ᱟᱨ ᱵᱮᱸᱠ ᱡᱚᱲᱟᱣ ᱢᱮᱱᱟᱜᱼᱟ",
    saveProfileBtn: "💾 ᱯᱨᱚᱯᱷᱟᱭᱤᱞ ᱥᱟᱧᱪᱟᱣ ᱢᱮ",
    backHomeBtn: "ᱚᱲᱟᱜ ᱨᱩᱣᱟᱹᱲ ᱢᱮ",
    eligTitle: "ᱟᱢ ᱞᱟᱹᱜᱤᱫ ᱥᱠᱚᱞᱟᱨᱥᱤᱯ",
    eligSubtitle: "ᱟᱢᱟᱜ ᱯᱨᱚᱯᱷᱟᱭᱤᱞ ᱞᱮᱠᱟᱛᱮ ᱚᱠᱟ ᱥᱠᱤᱢ ᱧᱟᱢᱚᱜᱼᱟ ᱧᱮᱞ ᱢᱮ।",
    tabEligible: "ᱧᱟᱢᱚᱜᱼᱟ",
    tabNotEligible: "ᱵᱟᱝ ᱧᱟᱢᱚᱜᱼᱟ",
    tabAll: "ᱥᱟᱱᱟᱢ",
    docsTitle: "ᱠᱟᱜᱚᱡᱽ ᱛᱮᱭᱟᱨ ᱡᱟᱸᱪ",
    docsSubtitle: "ᱡᱟᱦᱟᱸ ᱠᱟᱜᱚᱡᱽ ᱢᱮᱱᱟᱜᱼᱟ ᱴᱤᱠ ᱢᱮ।",
    docsProgressLabel: "ᱠᱟᱜᱚᱡᱽ ᱛᱮᱭᱟᱨ",
    commonMistakesTitle: "ᱪᱮᱫᱟᱜ ᱯᱷᱚᱨᱚᱢ ᱨᱚᱫᱽ ᱦᱩᱭᱩᱜᱼᱟ?",
    mistake1: "ᱢᱟᱨᱮ ᱟᱭ ᱠᱟᱜᱚᱡᱽ: 6 ᱪᱟᱸᱫᱚ ᱵᱷᱤᱛᱨᱤ ᱨᱮᱱᱟᱜ ᱦᱩᱭᱩᱜ ᱞᱟᱹᱠᱛᱤ।",
    mistake2: "ᱧᱩᱛᱩᱢ ᱵᱷᱮᱜᱟᱨ: ᱟᱫᱷᱟᱨ, ᱢᱟᱨᱠᱥᱤᱴ ᱟᱨ ᱵᱮᱸᱠ ᱨᱮ ᱧᱩᱛᱩᱢ ᱢᱤᱫ ᱛᱟᱦᱮᱸᱱ ᱢᱟ।",
    mistake3: "ᱫᱷᱩᱸᱫᱷᱞᱟᱹ ᱯᱷᱚᱴᱚ: ᱥᱟᱯᱷᱟ ᱢᱟᱨᱥᱟᱞ ᱨᱮ ᱯᱷᱚᱴᱚ ᱛᱩᱞᱟᱹᱣ ᱢᱮ।",
    mistake4: "ᱵᱮᱸᱠ-ᱟᱫᱷᱟᱨ ᱞᱤᱝᱠ: ᱵᱮᱸᱠ ᱨᱮ NPCI/ᱟᱫᱷᱟᱨ ᱡᱚᱲᱟᱣ ᱛᱟᱦᱮᱸᱱ ᱢᱟ।",
    readyStartAppBtn: "ᱤᱧ ᱛᱮᱭᱟᱨ ᱜᱮᱭᱟ – ᱟᱨᱫᱟᱥ ᱮᱦᱚᱵ ᱢᱮ",
    backSchemesBtn: "ᱥᱠᱤᱢ ᱛᱮ ᱨᱩᱣᱟᱹᱲ ᱢᱮ",
    applyTitle: "ᱟᱨᱫᱟᱥ ᱵᱷᱮᱡᱟᱭ ᱢᱮ",
    applySubtitle: "ᱠᱟᱜᱚᱡᱽ ᱡᱚᱲᱟᱣ ᱠᱟᱛᱮ ᱢᱤᱫ ᱫᱷᱟᱣ ᱵᱷᱮᱡᱟᱭ ᱢᱮ।",
    uploadDocsTitle: "ᱠᱟᱜᱚᱡᱽ ᱟᱯᱞᱚᱰ ᱢᱮ",
    uploadDocsHint: "ᱯᱷᱚᱱ ᱠᱷᱚᱱ ᱯᱷᱟᱭᱤᱞ ᱵᱟᱪᱷᱟᱣ ᱢᱮ।",
    applyConfirmLabel: "ᱤᱧᱟᱜ ᱥᱟᱱᱟᱢ ᱵᱤᱵᱽᱨᱚᱱ ᱥᱟᱹᱨᱤ ᱜᱮᱭᱟ।",
    submitAppBtn: "ᱟᱨᱫᱟᱥ ᱡᱚᱢᱟᱭ ᱢᱮ",
    backDocsBtn: "ᱛᱟᱹᱞᱠᱟᱹ ᱛᱮ ᱨᱩᱣᱟᱹᱲ",
    trackerTitle: "ᱟᱨᱫᱟᱥ ᱥᱴᱮᱴᱟᱥ ᱴᱨᱮᱠᱟᱨ",
    trackerSubtitle: "ᱵᱮᱸᱠ ᱴᱟᱠᱟ ᱦᱤᱡᱩᱜ ᱫᱷᱟᱹᱵᱤᱡ ᱧᱮᱞ ᱢᱮ।",
    notifyTitle: "ᱥᱴᱮᱴᱟᱥ ᱵᱚᱫᱚᱞ ᱞᱮᱱᱠᱷᱟᱱ ᱞᱟᱹᱭ ᱟᱹᱧ ᱢᱮ",
    notifyDesc: "ᱥᱩᱪᱱᱟ ᱞᱚᱜᱚᱱ ᱧᱟᱢ ᱢᱮ।",
    helpBtnText: "ᱜᱚᱲᱚ (Help)",
    helpTitle: "ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱜᱚᱲᱚ ᱛᱟᱞᱢᱟ",
    helpSubtitle: "ᱟᱢᱟᱜ ᱯᱟᱹᱨᱥᱤ ᱛᱮ ᱥᱚᱡᱷᱮ ᱛᱮᱞᱟ",
    chooseLangLabel: "ᱯᱟᱹᱨᱥᱤ:",
    tapQuestion: "ᱠᱩᱠᱞᱤ ᱨᱮ ᱚᱛᱟᱭ ᱢᱮ:",
    askBtn: "ᱠᱩᱞᱤ ᱢᱮ"
  },
  gon: {
    appName: "गोंडी छात्र पोर्टल (Tribal Scholar)",
    savedLocally: "फोन ते सुरक्षित",
    logoutBtn: "लॉगआउट",
    navHome: "लोन (Home)",
    navScholarships: "सर्व योजना",
    navProfile: "प्रोफ़ाइल",
    navEligible: "पात्रता",
    navDocs: "कागज़",
    navTrack: "स्टेटस",
    listenBtn: "केंजाम (Listen)",
    stopBtn: "रोका",
    loginTitle: "कोया / आदिवासी छात्रवृत्ति पोर्टल",
    loginSubtitle: "ST छात्रां साठी बद्दो छात्रवृत्ति एकच जागेवर।",
    demoBannerText: "लवकर तपासण्याक Demo Login दाबा (ST, ₹2L, 75%, UG)।",
    demoLoginBtn: "डेमो लॉगिन (1 क्लिक)",
    tabMobileOtp: "मोबाइल + OTP",
    tabPassword: "नाव + पासवर्ड",
    mobileLabel: "मोबाइल नंबर (10 अंक)",
    enterOtpLabel: "4 अंकी OTP टाका",
    getOtpBtn: "OTP धाडा",
    verifyLoginBtn: "तपासा अनी लॉगिन करा",
    usernameLabel: "मोबाइल किंवा ईमेल",
    passwordLabel: "पासवर्ड",
    loginBtn: "लॉगिन",
    newStudentLink: "नवा छात्र? इथे नाव नोंदवा →",
    registerHeading: "नवा खाता बनवा",
    registerSub: "फक्त 30 सेकंद लागतील।",
    fullNameLabel: "पूर्ण नाव",
    createPassLabel: "नवा पासवर्ड",
    confirmPassLabel: "पासवर्ड परत टाका",
    registerSubmitBtn: "खाता बनवा",
    alreadyHaveAccount: "लॉगिन वर जा",
    privacyNote: "तुमचा डेटा तुमच्याच फोनवर राहतो।",
    helloWord: "सेवा जोहार",
    welcomeBack: "सेवा जोहार (Welcome)",
    dashEncouragement: "चला, तुमच्या साठी योग्य छात्रवृत्ति शोधूया।",
    whatNext: "पुढे काय करायचे?",
    cardProfileTitle: "माझी प्रोफ़ाइल",
    cardProfileDesc: "माहिती एकदाच भरा।",
    cardEligibleTitle: "पात्रता तपासा",
    cardEligibleDesc: "कोणत्या योजना मिळतील आणि का, पहा।",
    cardTrackTitle: "अर्ज ट्रॅक करा",
    cardTrackDesc: "बँकेत पैसे येईपर्यंत स्टेटस पहा।",
    cardAllSchemesTitle: "सर्व आदिवासी (ST) छात्रवृत्ति योजना",
    cardAllSchemesDesc: "पात्रता अटी आणि आवश्यक कागदपत्रे स्लाइड-डाउन मध्ये पहा।",
    exploreSchemesBtn: "सर्व पहा →",
    allSchemesTitle: "सर्व चालू ST छात्रवृत्ति योजना",
    allSchemesSub: "पात्रता नियम आणि कागदपत्रे पाहण्यासाठी कार्डवर टॅप करा।",
    necessaryDocsGuideTitle: "📂 अर्जासाठी आवश्यक कागदपत्रे",
    necessaryDocsGuideSub: "अर्ज करण्यापूर्वी ही 7 कागदपत्रे तयार ठेवा।",
    studentPhotoTitle: "विद्यार्थ्याचा फोटो",
    studentPhotoHint: "स्पष्ट पासपोर्ट फोटो अपलोड करा।",
    uploadPhotoBtn: "फोटो अपलोड करा",
    useDemoPhotoBtn: "नमुना फोटो",
    removePhotoBtn: "काढा",
    howItWorksTitle: "कसे काम करते (4 सोप्या पायऱ्या)",
    step1Short: "प्रोफ़ाइल भरा",
    step1Desc: "गुण, उत्पन्न आणि ST माहिती भरा।",
    step2Short: "योजना पहा",
    step2Desc: "पास किंवा नापास कारण पहा।",
    step3Short: "कागज़ तपासा",
    step3Desc: "अपलोड आधी चूक टाळा।",
    step4Short: "अर्ज व ट्रॅक",
    step4Desc: "पैसे येईपर्यंत ट्रॅक करा।",
    profileTitle: "माझी प्रोफ़ाइल",
    profileSubtitle: "एकदाच भरा, सर्व योजना साठी।",
    stateLabel: "राज्य *",
    categoryLabel: "जात प्रवर्ग (Category) *",
    categoryHelp: "ह्या योजना ST (आदिवासी) छात्रां साठी आहेत।",
    incomeLabel: "कुटुंबाचे वार्षिक उत्पन्न (₹) *",
    incomeHelp: "नवीन उत्पन्न दाखला पहा।",
    marksLabel: "मागील वर्गाचे गुण (%) *",
    courseLabel: "सध्याचे शिक्षण *",
    bankTitle: "बँक तपशील (ऐच्छिक)",
    bankSub: "पैसे थेट खात्यात येण्यासाठी।",
    bankNameLabel: "बँकेचे नाव",
    bankAccLabel: "खाते क्रमांक",
    ifscLabel: "IFSC कोड",
    aadhaarSeedLabel: "माझे आधार बँकेशी जोडलेले आहे",
    saveProfileBtn: "💾 प्रोफ़ाइल जतन करा",
    backHomeBtn: "मागे जा",
    eligTitle: "तुमच्यासाठी छात्रवृत्ति योजना",
    eligSubtitle: "कोणत्या योजना मिळतील आणि का, ते पहा।",
    tabEligible: "पात्र",
    tabNotEligible: "अपात्र",
    tabAll: "सर्व",
    docsTitle: "कागदपत्र तपासणी",
    docsSubtitle: "जे कागद तयार आहेत त्यावर टिक करा।",
    docsProgressLabel: "कागद तयारी",
    commonMistakesTitle: "अर्ज का नाकारला जातो? (तपासा)",
    mistake1: "जुना उत्पन्न दाखला: मागील 6 महिन्यांतील असावा।",
    mistake2: "नावात चूक: आधार, गुणपत्रक आणि पासबुकवर नाव एकच असावे।",
    mistake3: "अस्पष्ट फोटो: उजेडात स्पष्ट फोटो काढा।",
    mistake4: "बँक-आधार लिंक: बँकेत NPCI लिंक करून घ्या।",
    readyStartAppBtn: "मी तयार आहे – अर्ज सुरू करा",
    backSchemesBtn: "योजनांवर परत जा",
    applyTitle: "अर्ज तपासा आणि पाठवा",
    applySubtitle: "कागद जोडून एकदाच अर्ज पाठवा।",
    uploadDocsTitle: "कागद अपलोड करा",
    uploadDocsHint: "फाइल निवडा किंवा सैंपल वापरा।",
    applyConfirmLabel: "माझी सर्व माहिती बरोबर आहे।",
    submitAppBtn: "अर्ज सबमिट करा",
    backDocsBtn: "यादीवर परत जा",
    trackerTitle: "अर्ज स्टेटस ट्रॅकर",
    trackerSubtitle: "बँकेत पैसे येईपर्यंत प्रत्येक पायरी पहा।",
    notifyTitle: "स्टेटस बदलल्यास कळवा",
    notifyDesc: "अधिकाऱ्याने तपासल्यावर लगेच अलर्ट मिळेल।",
    helpBtnText: "मदत",
    helpTitle: "छात्र मदत केंद्र",
    helpSubtitle: "तुमच्या भाषेत सोपी उत्तरे",
    chooseLangLabel: "भाषा:",
    tapQuestion: "प्रश्नावर टॅप करा:",
    askBtn: "विचारा"
  },
  bhb: {
    appName: "भीली छात्र पोर्टल (Tribal Scholar)",
    savedLocally: "फोन मा सुरक्षित",
    logoutBtn: "बाहर निकलो",
    navHome: "घर (Home)",
    navScholarships: "बधी योजना",
    navProfile: "प्रोफ़ाइल",
    navEligible: "लायकी",
    navDocs: "कागज़",
    navTrack: "स्टेटस",
    listenBtn: "हामळो (Listen)",
    stopBtn: "रोको",
    loginTitle: "आदिवासी छात्रवृत्ति पोर्टल",
    loginSubtitle: "ST भणवा वाला छोरा-छोरी हारु बधी योजना एक ठेक।",
    demoBannerText: "जल्दी देखवा हारु Demo Login दाबो (ST, ₹2L, 75%, UG)।",
    demoLoginBtn: "डेमो लॉगिन (1 क्लिक)",
    tabMobileOtp: "मोबाइल + OTP",
    tabPassword: "नाम + पासवर्ड",
    mobileLabel: "मोबाइल नंबर (10 अंक)",
    enterOtpLabel: "4 अंक नो OTP नाखो",
    getOtpBtn: "OTP मेलो",
    verifyLoginBtn: "जांचो अने लॉगिन करो",
    usernameLabel: "मोबाइल के ईमेल",
    passwordLabel: "पासवर्ड",
    loginBtn: "लॉगिन",
    newStudentLink: "नवा छोरा छो? यां नाव लिखावो →",
    registerHeading: "नवु खातु बनावो",
    registerSub: "एक ज वार खातु बनावु पड़े।",
    fullNameLabel: "पुरो नाम",
    createPassLabel: "नवो पासवर्ड",
    confirmPassLabel: "पाछो पासवर्ड नाखो",
    registerSubmitBtn: "खातु बनावो",
    alreadyHaveAccount: "लॉगिन पर जावो",
    privacyNote: "तमारी माहिती तमारा फोन मा ज रेहे।",
    helloWord: "जोहार",
    welcomeBack: "जोहार (Welcome)",
    dashEncouragement: "चलो, तमारा हारु सही छात्रवृत्ति सोधीए।",
    whatNext: "हवे शु करवु छे?",
    cardProfileTitle: "मारी प्रोफ़ाइल",
    cardProfileDesc: "माहिती एक ज वार भरो।",
    cardEligibleTitle: "लायकी जांचो",
    cardEligibleDesc: "कई योजना मळशे अने केम, देखो।",
    cardTrackTitle: "अर्जी देखो",
    cardTrackDesc: "बैंक मा पइसा आवे तां सुधी देखो।",
    cardAllSchemesTitle: "बधी आदिवासी (ST) छात्रवृत्ति योजना",
    cardAllSchemesDesc: "लायकी ना नियम अने जरूरी कागज़ स्लाइड-डाउन मा देखो।",
    exploreSchemesBtn: "बधी देखो →",
    allSchemesTitle: "बधी चालू ST छात्रवृत्ति योजना",
    allSchemesSub: "लायकी अने कागज़ देखवा हारु कोई पण कार्ड पर दाबो।",
    necessaryDocsGuideTitle: "📂 अर्जी हारु जरूरी कागज़",
    necessaryDocsGuideSub: "अर्जी भरता पेला आ 7 कागज़ तयार राखो।",
    studentPhotoTitle: "भणवा वाला नो फोटो",
    studentPhotoHint: "साफ पासपोर्ट फोटो अपलोड करो।",
    uploadPhotoBtn: "फोटो अपलोड करो",
    useDemoPhotoBtn: "सैंपल फोटो",
    removePhotoBtn: "हटावो",
    howItWorksTitle: "आ केवी रीते चाले (4 सोपा पगला)",
    step1Short: "प्रोफ़ाइल भरो",
    step1Desc: "टका, आवक अने ST विगत भरो।",
    step2Short: "योजना देखो",
    step2Desc: "केम मळे के ना मळे ते जांणो।",
    step3Short: "कागज़ जांचो",
    step3Desc: "अपलोड पेला भूल सुधारो।",
    step4Short: "अर्जी अने ट्रॅक",
    step4Desc: "पइसा आवे तां सुधी देखो।",
    profileTitle: "मारी प्रोफ़ाइल",
    profileSubtitle: "एक वार भरो, बधी योजना हारु।",
    stateLabel: "राज्य *",
    categoryLabel: "जाति (Category) *",
    categoryHelp: "आ योजना ST (आदिवासी) छोरा-छोरी हारु छे।",
    incomeLabel: "कुटुंब नी वरस नी आवक (₹) *",
    incomeHelp: "नवो आवक नो दाखलो देखो।",
    marksLabel: "पाछला वरस ना टका (%) *",
    courseLabel: "अत्यारे कई भणतर चाले *",
    bankTitle: "बैंक विगत (मर्जी मुजब)",
    bankSub: "पइसा सीधा खाता मा आवा हारु।",
    bankNameLabel: "बैंक नु नाम",
    bankAccLabel: "खाता नंबर",
    ifscLabel: "IFSC कोड",
    aadhaarSeedLabel: "मारो आधार बैंक साथे जोड़ेल छे",
    saveProfileBtn: "💾 प्रोफ़ाइल साचवो",
    backHomeBtn: "पाछा जावो",
    eligTitle: "तमारा हारु छात्रवृत्ति योजना",
    eligSubtitle: "कई योजना मळशे अने केम, नीचे देखो।",
    tabEligible: "मळे तेवी",
    tabNotEligible: "ना मळे तेवी",
    tabAll: "बधी",
    docsTitle: "कागज़ नी तैयारी जांच",
    docsSubtitle: "जे कागज़ तयार होय तेना पर टिक करो।",
    docsProgressLabel: "कागज़ तैयारी",
    commonMistakesTitle: "अर्जी केम रद्द थाय छे? (आ खास देखो)",
    mistake1: "जुनो आवक दाखलो: 6 महिना नी अंदर नो होवो जोइए।",
    mistake2: "नाम मा भूल: आधार, मार्कशीट अने पासबुक मा नाम एक जेवु होय।",
    mistake3: "झांखो फोटो: उजास मा साफ फोटो पाड़ो।",
    mistake4: "बैंक-आधार लिंक: बैंक मा आधार / NPCI लिंक करावो।",
    readyStartAppBtn: "हुं तयार छु – अर्जी चालु करो",
    backSchemesBtn: "योजना पर पाछा जावो",
    applyTitle: "अर्जी जांचो अने मोकलो",
    applySubtitle: "कागज़ जोड़ी ने एक वार अर्जी मोकलो।",
    uploadDocsTitle: "कागज़ अपलोड करो",
    uploadDocsHint: "फोन माथी फाइल चुनो के सैंपल वापरो।",
    applyConfirmLabel: "मारी बधी माहिती अने कागज़ साचा छे।",
    submitAppBtn: "अर्जी जमा करो",
    backDocsBtn: "लिस्ट पर पाछा जावो",
    trackerTitle: "अर्जी स्टेटस ट्रॅकर",
    trackerSubtitle: "बैंक मा पइसा आवे तां सुधी हर पगलु देखो।",
    notifyTitle: "स्टेटस बदले तो खबर आपो",
    notifyDesc: "अधिकारी जांचे एटले तरत खबर मळे।",
    helpBtnText: "मदद",
    helpTitle: "छोरा-छोरी मदद केंद्र",
    helpSubtitle: "तमारी भाषा मा सोपा जवाब",
    chooseLangLabel: "भाषा:",
    tapQuestion: "सवाल पर दाबो:",
    askBtn: "पुछो"
  },
  ta: {
    appName: "தமிழ் மாணவர் தளம் (Tribal Scholar)",
    savedLocally: "சாதனத்தில் சேமிக்கப்பட்டது",
    logoutBtn: "வெளியேறு",
    navHome: "முகப்பு",
    navScholarships: "எல்லா திட்டங்கள்",
    navProfile: "சுயவிவரம்",
    navEligible: "தகுதி",
    navDocs: "ஆவணங்கள்",
    navTrack: "நிலை",
    listenBtn: "கேளுங்கள்",
    stopBtn: "நிறுத்து",
    loginTitle: "பழங்குடியினர் கல்வி உதவித்தொகை தளம்",
    loginSubtitle: "இந்தியா முழுவதும் உள்ள ST மாணவர்களுக்கான கல்வி உதவித்தொகைகள் ஒரே இடத்தில்.",
    demoBannerText: "விரைவாகப் பார்க்க வேண்டுமா? டெமோ மாணவர் உள்நுழைவைப் பயன்படுத்துங்கள் (ST, ₹2L வருமானம், 75%, UG).",
    demoLoginBtn: "டெமோ உள்நுழைவு (1-கிளிக்)",
    tabMobileOtp: "மொபைல் + OTP",
    tabPassword: "பயனர் பெயர் + கடவுச்சொல்",
    mobileLabel: "மொபைல் எண் (10 இலக்கங்கள்)",
    enterOtpLabel: "4 இலக்க OTP-ஐ உள்ளிடவும்",
    getOtpBtn: "OTP அனுப்பு",
    verifyLoginBtn: "சரிபார்த்து உள்நுழை",
    usernameLabel: "மொபைல் எண் அல்லது மின்னஞ்சல்",
    passwordLabel: "கடவுச்சொல்",
    loginBtn: "உள்நுழை",
    newStudentLink: "புதிய மாணவரா? இங்கே பதிவு செய்யுங்கள் →",
    registerHeading: "புதிய மாணவர் கணக்கு உருவாக்கவும்",
    registerSub: "30 வினாடிகள் போதும். ஒருமுறை கணக்கு உருவாக்குங்கள்.",
    fullNameLabel: "முழுப் பெயர்",
    createPassLabel: "கடவுச்சொல் உருவாக்கு",
    confirmPassLabel: "கடவுச்சொல்லை மீண்டும் உள்ளிடு",
    registerSubmitBtn: "கணக்கு உருவாக்கித் தொடங்கு",
    alreadyHaveAccount: "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைவுக்குச் செல்லுங்கள்",
    privacyNote: "உங்கள் தரவு இந்தச் சாதனத்திலேயே பாதுகாப்பாக இருக்கும். மெதுவான இணையத்திலும் வேலை செய்யும்.",
    helloWord: "வணக்கம்",
    welcomeBack: "நல்வரவு",
    dashEncouragement: "உங்களுக்கு ஏற்ற உதவித்தொகைகளைப் படிப்படியாகக் கண்டறிவோம்.",
    whatNext: "அடுத்து என்ன செய்ய விரும்புகிறீர்கள்?",
    cardProfileTitle: "என் சுயவிவரம்",
    cardProfileDesc: "உங்கள் விவரங்களை ஒருமுறை நிரப்புங்கள். மீண்டும் தட்டச்சு செய்யத் தேவையில்லை.",
    cardEligibleTitle: "தகுதியைச் சரிபார்",
    cardEligibleDesc: "நீங்கள் தகுதி பெறும் திட்டங்களையும் அதற்கான காரணங்களையும் பாருங்கள்.",
    cardTrackTitle: "விண்ணப்ப நிலை",
    cardTrackDesc: "விண்ணப்பம் சமர்ப்பித்தது முதல் வங்கியில் பணம் வரும் வரை பின்தொடருங்கள்.",
    cardAllSchemesTitle: "அனைத்து ST கல்வி உதவித்தொகைகளும்",
    cardAllSchemesDesc: "தகுதி விதிகளையும் தேவையான ஆவணங்களையும் கீழே திறந்து பாருங்கள்.",
    exploreSchemesBtn: "அனைத்தையும் பார் →",
    allSchemesTitle: "அனைத்து ST கல்வி உதவித்தொகை திட்டங்கள்",
    allSchemesSub: "முழு தகுதி விதிகளும் தேவையான ஆவணங்களும் பார்க்க எந்த அட்டையையும் தட்டுங்கள்.",
    necessaryDocsGuideTitle: "📂 ST உதவித்தொகை விண்ணப்பத்திற்குத் தேவையான ஆவணங்கள்",
    necessaryDocsGuideSub: "விண்ணப்பிக்கும் முன் இந்த 7 ஆவணங்களை உங்கள் போனில் தயாராக வைத்திருங்கள்.",
    studentPhotoTitle: "மாணவர் பாஸ்போர்ட் புகைப்படம்",
    studentPhotoHint: "தெளிவான முகப் புகைப்படம் (JPG/PNG). உங்கள் சாதனத்தில் சேமிக்கப்பட்டு விண்ணப்பங்களில் தானாக இணைக்கப்படும்.",
    uploadPhotoBtn: "புகைப்படம் பதிவேற்று",
    useDemoPhotoBtn: "மாதிரி படம்",
    removePhotoBtn: "நீக்கு",
    howItWorksTitle: "இது எப்படி வேலை செய்கிறது (4 எளிய படிகள்)",
    step1Short: "சுயவிவரம் சேமி",
    step1Desc: "மதிப்பெண், வருமானம் & ST விவரங்களை ஒருமுறை உள்ளிடுங்கள்.",
    step2Short: "பொருத்தங்கள் பார்",
    step2Desc: "ஒவ்வொரு விதியிலும் தேர்ச்சி அல்லது தோல்விக்கான காரணத்தை அறியுங்கள்.",
    step3Short: "ஆவணங்கள் சரிபார்",
    step3Desc: "பதிவேற்றும் முன்பே தவறுகளைத் தவிர்க்கவும்.",
    step4Short: "விண்ணப்பி & பார்",
    step4Desc: "பணம் வங்கிக்கு வரும் வரை நிலையைப் பாருங்கள்.",
    profileTitle: "என் ஒருமுறை சுயவிவரம்",
    profileSubtitle: "இதை ஒருமுறை நிரப்புங்கள். உங்களுக்கான அனைத்து உதவித்தொகைகளையும் இதன் மூலம் கண்டறிவோம்.",
    stateLabel: "சொந்த மாநிலம் *",
    categoryLabel: "பிரிவு (Category) *",
    categoryHelp: "இந்தத் திட்டங்கள் குறிப்பாக ST மாணவர்களுக்கானவை.",
    incomeLabel: "குடும்ப ஆண்டு வருமானம் (வருடத்திற்கு ₹) *",
    incomeHelp: "சமீபத்திய வருமானச் சான்றிதழைப் பாருங்கள். எ.கா: 200000 என்றால் ₹2 லட்சம்.",
    marksLabel: "முந்தைய வகுப்பு / தேர்வு மதிப்பெண் (%) *",
    courseLabel: "தற்போதைய படிப்பு நிலை *",
    bankTitle: "வங்கி விவரங்கள் (இப்போது விருப்பத்தேர்வு)",
    bankSub: "உதவித்தொகைப் பணம் நேரடியாக உங்கள் கணக்கிற்கு வரப் பிறகு தேவைப்படும்.",
    bankNameLabel: "வங்கியின் பெயர்",
    bankAccLabel: "கணக்கு எண்",
    ifscLabel: "IFSC குறியீடு",
    aadhaarSeedLabel: "என் ஆதார் இந்த வங்கிக் கணக்குடன் இணைக்கப்பட்டுள்ளது",
    saveProfileBtn: "💾 சுயவிவரத்தைச் சேமித்து தகுதியைச் சரிபார்",
    backHomeBtn: "முகப்புக்குத் திரும்பு",
    eligTitle: "உங்களுக்குப் பொருத்தமான உதவித்தொகைகள்",
    eligSubtitle: "உங்கள் சுயவிவரத்தின் அடிப்படையில் எதற்குத் தகுதி உள்ளது — ஏன் என்று பாருங்கள்.",
    tabEligible: "தகுதியானவை",
    tabNotEligible: "தகுதியற்றவை",
    tabAll: "அனைத்தும்",
    docsTitle: "ஆவணத் தயார்நிலை சரிபார்ப்பு",
    docsSubtitle: "தயாராக உள்ள ஆவணங்களை டிக் செய்யுங்கள். விண்ணப்பிக்கும் முன் பொதுவான தவறுகளைத் தவிர்க்க உதவுகிறோம்.",
    docsProgressLabel: "ஆவணத் தயார்நிலை",
    commonMistakesTitle: "விண்ணப்பங்கள் ஏன் நிராகரிக்கப்படுகின்றன? (இவற்றைச் சரிபாருங்கள்!)",
    mistake1: "பழைய வருமானச் சான்றிதழ்: கடந்த 6 மாதங்களுக்குள் எடுக்கப்பட்டதாக இருக்க வேண்டும்.",
    mistake2: "பெயர் வேறுபாடு: ஆதார், மதிப்பெண் பட்டியல் மற்றும் வங்கி பாஸ்புக்கில் பெயர் ஒரே மாதிரி இருக்க வேண்டும்.",
    mistake3: "மங்கலான புகைப்படம்: எழுத்துகள் தெளிவாகத் தெரிய பகல் வெளிச்சத்தில் சமமான மேசையில் படம் எடுக்கவும்.",
    mistake4: "வங்கி ஆதார் இணைப்பு: பணம் வர வங்கியில் NPCI / ஆதார் சீடிங் செய்யச் சொல்லுங்கள்.",
    readyStartAppBtn: "நான் தயார் – விண்ணப்பத்தைத் தொடங்கு",
    backSchemesBtn: "திட்டங்களுக்குத் திரும்பு",
    applyTitle: "விவரங்களை உறுதி செய்து விண்ணப்பி",
    applySubtitle: "உங்கள் சுயவிவரம் ஏற்கனவே நிரப்பப்பட்டுள்ளது. ஆவணங்களை இணைத்து சமர்ப்பிக்கவும்.",
    uploadDocsTitle: "ஆவணங்களை இணைக்கவும் (எளிய பதிவேற்றச் சரிபார்ப்பு)",
    uploadDocsHint: "உங்கள் போனிலிருந்து கோப்பைத் தேர்ந்தெடுக்கவும் அல்லது விரைவு சோதனைக்கு 'மாதிரி ஆவணம்' தட்டவும்.",
    applyConfirmLabel: "என் விவரங்களும் ஆவணங்களும் உண்மையானவை என உறுதிப்படுத்துகிறேன். என் விண்ணப்பத்தைச் சமர்ப்பிக்கவும்.",
    submitAppBtn: "விண்ணப்பத்தைச் சமர்ப்பி",
    backDocsBtn: "சரிபார்ப்புப் பட்டியலுக்குத் திரும்பு",
    trackerTitle: "விண்ணப்ப நிலை கண்காணிப்பு",
    trackerSubtitle: "வங்கிக் கணக்கில் பணம் சேரும் வரை ஒவ்வொரு கட்டத்தையும் தெளிவாகப் பாருங்கள்.",
    notifyTitle: "நிலை மாறும்போது அறிவிக்கவும்",
    notifyDesc: "அதிகாரி உங்கள் படிவத்தைச் சரிபார்க்கும்போது அல்லது ஏற்கும்போது உடனடி தகவல் பெறுங்கள்.",
    helpBtnText: "உதவி",
    helpTitle: "மாணவர் உதவி மையம்",
    helpSubtitle: "உங்கள் மொழியில் எளிய பதில்கள்",
    chooseLangLabel: "மொழி:",
    tapQuestion: "பதிலைப் பெற ஒரு கேள்வியைத் தட்டுங்கள்:",
    askBtn: "கேள்"
  },
  // DRAFT: needs review by a native speaker before public release
  kru: {
    appName: "कुड़ुख़ छात्र पोर्टल (Tribal Scholar)",
    savedLocally: "फोन नू रक्खआ",
    logoutBtn: "लॉगआउट",
    navHome: "एड़पा (Home)",
    navScholarships: "सब्बे योजना",
    navProfile: "प्रोफ़ाइल",
    navEligible: "पात्रता",
    navDocs: "कागज़",
    navTrack: "स्टेटस",
    listenBtn: "मेना (Listen)",
    stopBtn: "रोका",
    loginTitle: "आदिवासी छात्रवृत्ति पोर्टल",
    loginSubtitle: "भारत के सब्बे ST छात्र खातिर छात्रवृत्ति ओंड ठेक नू।",
    demoBannerText: "जल्दी ईरा गे Demo Login दाबा (ST, ₹2L आय, 75%, UG)।",
    demoLoginBtn: "डेमो लॉगिन (1-क्लिक)",
    tabMobileOtp: "मोबाइल + OTP",
    tabPassword: "नाम + पासवर्ड",
    mobileLabel: "मोबाइल नंबर (10 अंक)",
    enterOtpLabel: "4 अंक के OTP टुड़आ",
    getOtpBtn: "OTP तैआ",
    verifyLoginBtn: "जांचा अरा लॉगिन नना",
    usernameLabel: "मोबाइल नंबर चाहे ईमेल",
    passwordLabel: "पासवर्ड",
    loginBtn: "लॉगिन",
    newStudentLink: "पुना छात्र हिकदर? इया रजिस्टर नना →",
    registerHeading: "पुना छात्र खाता कमआ",
    registerSub: "30 सेकंड लग्गी। ओंड खेप खाता कमआ।",
    fullNameLabel: "पूरा नामे",
    createPassLabel: "पासवर्ड कमआ",
    confirmPassLabel: "पासवर्ड दोहरा के टुड़आ",
    registerSubmitBtn: "खाता कमआ अरा शुरू नना",
    alreadyHaveAccount: "पहिले ले खाता रही? लॉगिन नू कला",
    privacyNote: "निंघै डेटा इ फोन नू रई। धीमा इंटरनेट नू हूँ चलई।",
    helloWord: "जोहार",
    welcomeBack: "जोहार (Welcome)",
    dashEncouragement: "चला, निंघै खातिर सही छात्रवृत्ति ताकाद।",
    whatNext: "आगे एंद्रा नना बेद्दर?",
    cardProfileTitle: "एंग्है प्रोफ़ाइल",
    cardProfileDesc: "निंघै जानकारी ओंड खेप भरा। फेर टुड़ना मल लग्गी।",
    cardEligibleTitle: "पात्रता जांचा",
    cardEligibleDesc: "एका योजना मिलई अरा एंदेर्गे, ईरा।",
    cardTrackTitle: "आवेदन ट्रैक नना",
    cardTrackDesc: "फॉर्म जमा ले बैंक नू टका बरना तक ईरा।",
    cardAllSchemesTitle: "सब्बे आदिवासी (ST) छात्रवृत्ति योजना",
    cardAllSchemesDesc: "पात्रता नियम अरा जरूरी कागज़ स्लाइड-डाउन नू ईरा।",
    exploreSchemesBtn: "सब्बे ईरा →",
    allSchemesTitle: "सब्बे ST छात्रवृत्ति योजना",
    allSchemesSub: "नियम अरा जरूरी कागज़ ईरा गे कोई कार्ड नू दाबा।",
    necessaryDocsGuideTitle: "📂 ST छात्रवृत्ति आवेदन खातिर जरूरी कागज़",
    necessaryDocsGuideSub: "आवेदन नना ले पहिले इ 7 कागज़ फोन नू तैयार रक्खा।",
    studentPhotoTitle: "छात्र के पासपोर्ट फोटो",
    studentPhotoHint: "साफ चेहरा के फोटो (JPG/PNG)। निंघै फोन नू सुरक्षित रई।",
    uploadPhotoBtn: "फोटो अपलोड नना",
    useDemoPhotoBtn: "सैंपल फोटो",
    removePhotoBtn: "हटाबा",
    howItWorksTitle: "इद एकसे काम ननू (4 आसान कदम)",
    step1Short: "प्रोफ़ाइल बचाबा",
    step1Desc: "अंक, आय अरा ST जानकारी ओंड खेप भरा।",
    step2Short: "योजना ईरा",
    step2Desc: "हर नियम नू पास चाहे फेल एंदेर्गे, अखा।",
    step3Short: "कागज़ जांचा",
    step3Desc: "अपलोड ले पहिले गलती सुधार नना।",
    step4Short: "आवेदन अरा ट्रैक",
    step4Desc: "बैंक नू टका बरना तक ईरा।",
    profileTitle: "एंग्है ओंड खेप प्रोफ़ाइल",
    profileSubtitle: "इद ओंड खेप भरा। इनी ले सब्बे छात्रवृत्ति ताकाद।",
    stateLabel: "राज्य *",
    categoryLabel: "जाति / वर्ग (Category) *",
    categoryHelp: "इ योजना खास कर ST छात्र खातिर हई।",
    incomeLabel: "कुटुंब के बरस आय (₹ प्रति वर्ष) *",
    incomeHelp: "पुना आय प्रमाणपत्र ईरा। जइसे: 200000 माने ₹2 लाख।",
    marksLabel: "पिछला कक्षा के अंक (%) *",
    courseLabel: "अभी के पढ़ाई स्तर *",
    bankTitle: "बैंक विवरण (अभी जरूरी मल्ला)",
    bankSub: "बाद नू छात्रवृत्ति के टका सीधा खाता नू बरना खातिर।",
    bankNameLabel: "बैंक के नामे",
    bankAccLabel: "खाता नंबर",
    ifscLabel: "IFSC कोड",
    aadhaarSeedLabel: "एंग्है आधार इ बैंक खाता संग्हे जुड़ल रही",
    saveProfileBtn: "💾 प्रोफ़ाइल बचाबा अरा पात्रता जांचा",
    backHomeBtn: "एड़पा वापस कला",
    eligTitle: "निंघै खातिर छात्रवृत्ति योजना",
    eligSubtitle: "निंघै प्रोफ़ाइल हिसाब ले एका योजना मिलई अरा एंदेर्गे, ईरा।",
    tabEligible: "योग्य",
    tabNotEligible: "अयोग्य",
    tabAll: "सब्बे",
    docsTitle: "कागज़ तैयारी जांच",
    docsSubtitle: "जे कागज़ तैयार रही ओपर टिक नना। आवेदन ले पहिले आम गलती ले बचा।",
    docsProgressLabel: "कागज़ तैयारी",
    commonMistakesTitle: "आवेदन एंदेर्गे रद्द मनि? (इद जरूर जांचा!)",
    mistake1: "पुरना आय प्रमाणपत्र: पिछला 6 महिना के अंदर के मना चाही।",
    mistake2: "नामे नू फर्क: आधार, मार्कशीट अरा बैंक पासबुक नू नामे ओंड जइसन मना चाही।",
    mistake3: "धुंधला फोटो: दिन के उजाला नू साफ फोटो खींचा।",
    mistake4: "बैंक आधार लिंक: बैंक नू जा के NPCI / आधार सीडिंग कराबा।",
    readyStartAppBtn: "एन तैयार रहदन – आवेदन शुरू नना",
    backSchemesBtn: "योजना नू वापस कला",
    applyTitle: "जांचा अरा आवेदन जमा नना",
    applySubtitle: "निंघै प्रोफ़ाइल पहिले ले भरल रही। कागज़ जोड़ा अरा जमा नना।",
    uploadDocsTitle: "कागज़ जोड़ा (आसान अपलोड जांच)",
    uploadDocsHint: "फोन ले फाइल चुना चाहे जल्दी डेमो खातिर 'सैंपल कागज़' दाबा।",
    applyConfirmLabel: "एन पक्का ननदन कि एंग्है जानकारी अरा कागज़ सही रही। आवेदन जमा नना।",
    submitAppBtn: "आवेदन जमा नना",
    backDocsBtn: "लिस्ट नू वापस कला",
    trackerTitle: "आवेदन स्टेटस ट्रैकर",
    trackerSubtitle: "बैंक खाता नू टका बरना तक हर कदम साफ ईरा।",
    notifyTitle: "स्टेटस बदलना नू खबर चिया",
    notifyDesc: "अधिकारी फॉर्म जांचा चाहे मंजूर नना नू तुरंत खबर मिलई।",
    helpBtnText: "मदद",
    helpTitle: "छात्र मदद केंद्र",
    helpSubtitle: "निंघै भाखा नू आसान जवाब",
    chooseLangLabel: "भाखा:",
    tapQuestion: "जवाब पावा गे सवाल नू दाबा:",
    askBtn: "मेंजा"
  },
  // DRAFT: needs review by a native speaker before public release
  unr: {
    appName: "मुंडारी छात्र पोर्टल (Tribal Scholar)",
    savedLocally: "फोन रे दोहोयाकाना",
    logoutBtn: "लॉगआउट",
    navHome: "ओड़ाक् (Home)",
    navScholarships: "सबेन योजना",
    navProfile: "प्रोफ़ाइल",
    navEligible: "पात्रता",
    navDocs: "कागज",
    navTrack: "स्टेटस",
    listenBtn: "आयुम में (Listen)",
    stopBtn: "तिंगु में",
    loginTitle: "आदिवासी छात्रवृत्ति पोर्टल",
    loginSubtitle: "भारत रेन ST छात्र को लागित सबेन छात्रवृत्ति मिद् ठाय रे।",
    demoBannerText: "तुरंत नेल लागित Demo Login दाबाव में (ST, ₹2L आय, 75%, UG)।",
    demoLoginBtn: "डेमो लॉगिन (1-क्लिक)",
    tabMobileOtp: "मोबाइल + OTP",
    tabPassword: "नुतुम + पासवर्ड",
    mobileLabel: "मोबाइल नंबर (10 अंक)",
    enterOtpLabel: "4 अंक रेयाक् OTP ओल में",
    getOtpBtn: "OTP कुल में",
    verifyLoginBtn: "जांच केयाते लॉगिन में",
    usernameLabel: "मोबाइल नंबर चाहे ईमेल",
    passwordLabel: "पासवर्ड",
    loginBtn: "लॉगिन",
    newStudentLink: "नावा छात्र? नेड़े रजिस्टर में →",
    registerHeading: "नावा छात्र खाता बानाव में",
    registerSub: "30 सेकंड लग्गोआ। मिद् दना खाता बानाव में।",
    fullNameLabel: "पूरा नुतुम",
    createPassLabel: "पासवर्ड बानाव में",
    confirmPassLabel: "पासवर्ड दोहड़ा ओल में",
    registerSubmitBtn: "खाता बानाव केयाते शुरू में",
    alreadyHaveAccount: "सिदा एते खाता मेनाक्आ? लॉगिन ते सेनोक् में",
    privacyNote: "आमाक् डेटा ने फोन रेगे सुरक्षित ताहेना। धीमा इंटरनेट रेओ कामाया।",
    helloWord: "जोहार",
    welcomeBack: "जोहार (Welcome)",
    dashEncouragement: "देला, आमाक् लागित सही छात्रवृत्ति नामेआ बु।",
    whatNext: "तायोम ते चेना सनाया?",
    cardProfileTitle: "अञाक् प्रोफ़ाइल",
    cardProfileDesc: "आमाक् विवरण मिद् दना पेरेच् में। बार-बार ओल का लग्गोआ।",
    cardEligibleTitle: "पात्रता जांच में",
    cardEligibleDesc: "ओका योजना नामोआ अरा चिकाते, नेल में।",
    cardTrackTitle: "आवेदन ट्रैक में",
    cardTrackDesc: "फॉर्म जमा एते बैंक रे टका हिजुक् तक नेल में।",
    cardAllSchemesTitle: "सबेन आदिवासी (ST) छात्रवृत्ति योजना",
    cardAllSchemesDesc: "पात्रता नियम अरा जरूरी कागज स्लाइड-डाउन रे नेल में।",
    exploreSchemesBtn: "सबेन नेल में →",
    allSchemesTitle: "सबेन ST छात्रवृत्ति योजना",
    allSchemesSub: "नियम अरा जरूरी कागज नेल लागित कार्ड रे दाबाव में।",
    necessaryDocsGuideTitle: "📂 ST छात्रवृत्ति आवेदन लागित जरूरी कागज",
    necessaryDocsGuideSub: "आवेदन सिदा रे ने 7 कागज फोन रे तैयार दोहो में।",
    studentPhotoTitle: "छात्र रेयाक् पासपोर्ट फोटो",
    studentPhotoHint: "साफ चेहरा फोटो (JPG/PNG)। आमाक् फोन रे सुरक्षित ताहेना।",
    uploadPhotoBtn: "फोटो अपलोड में",
    useDemoPhotoBtn: "सैंपल फोटो",
    removePhotoBtn: "हटाव में",
    howItWorksTitle: "नेआ चिकाते कामाया (4 आसान कदम)",
    step1Short: "प्रोफ़ाइल दोहो में",
    step1Desc: "अंक, आय अरा ST विवरण मिद् दना पेरेच् में।",
    step2Short: "योजना नेल में",
    step2Desc: "सब नियम रे पास चाहे फेल चिकाते, अड़ाक् में।",
    step3Short: "कागज जांच में",
    step3Desc: "अपलोड सिदा रे गलती सुधराव में।",
    step4Short: "आवेदन अरा ट्रैक",
    step4Desc: "बैंक रे टका हिजुक् तक नेल में।",
    profileTitle: "अञाक् मिद्-दना प्रोफ़ाइल",
    profileSubtitle: "नेआ मिद् दना पेरेच् में। नेते गे सबेन छात्रवृत्ति नामोआ।",
    stateLabel: "राज्य *",
    categoryLabel: "जाति / वर्ग (Category) *",
    categoryHelp: "ने योजना खास ST छात्र को लागित तना।",
    incomeLabel: "ओड़ाक् रेयाक् सिरमा आय (₹ प्रति वर्ष) *",
    incomeHelp: "नावा आय प्रमाणपत्र नेल में। जइसे: 200000 माने ₹2 लाख।",
    marksLabel: "तायोम कक्षा रेयाक् अंक (%) *",
    courseLabel: "नाहाक् पढ़ाव स्तर *",
    bankTitle: "बैंक विवरण (नाहाक् जरूरी का)",
    bankSub: "तायोम ते टका सीधा आमाक् खाता ते हिजुक् लागित।",
    bankNameLabel: "बैंक रेयाक् नुतुम",
    bankAccLabel: "खाता नंबर",
    ifscLabel: "IFSC कोड",
    aadhaarSeedLabel: "अञाक् आधार ने बैंक खाता ते जोड़ल मेनाक्आ",
    saveProfileBtn: "💾 प्रोफ़ाइल दोहो में अरा पात्रता नेल में",
    backHomeBtn: "ओड़ाक् ते रुवाड़ में",
    eligTitle: "आमाक् लागित छात्रवृत्ति योजना",
    eligSubtitle: "आमाक् प्रोफ़ाइल हिसाब ते ओका योजना नामोआ अरा चिकाते, नेल में।",
    tabEligible: "योग्य",
    tabNotEligible: "का योग्य",
    tabAll: "सबेन",
    docsTitle: "कागज तैयारी जांच",
    docsSubtitle: "ओका कागज तैयार मेनाक्आ ओना रे टिक में। आवेदन सिदा रे आम गलती एते बांचाव में।",
    docsProgressLabel: "कागज तैयारी",
    commonMistakesTitle: "आवेदन चिकाते रद्द होना? (नेआ जरूर जांच में!)",
    mistake1: "पुरना आय प्रमाणपत्र: तायोम 6 चांदू भीतर रे बानावाक् होबाओआ।",
    mistake2: "नुतुम रे फर्क: आधार, मार्कशीट अरा बैंक पासबुक रे नुतुम मिद् लेका ताहेन काजी।",
    mistake3: "धुंधला फोटो: सिंगी मर्साल रे साफ फोटो तुलाव में।",
    mistake4: "बैंक आधार लिंक: बैंक ते सेनोक् केयाते NPCI / आधार सीडिंग कराव में।",
    readyStartAppBtn: "अञ तैयार मेनाञा – आवेदन शुरू में",
    backSchemesBtn: "योजना ते रुवाड़ में",
    applyTitle: "जांच केयाते आवेदन जमा में",
    applySubtitle: "आमाक् प्रोफ़ाइल सिदा एते पेरेच् मेनाक्आ। कागज जोड़ केयाते जमा में।",
    uploadDocsTitle: "कागज जोड़ में (आसान अपलोड जांच)",
    uploadDocsHint: "फोन एते फाइल बाछाव में चाहे तुरंत डेमो लागित 'सैंपल कागज' दाबाव में।",
    applyConfirmLabel: "अञ पक्का काजी तना कि अञाक् विवरण अरा कागज सही मेनाक्आ। आवेदन जमा में।",
    submitAppBtn: "आवेदन जमा में",
    backDocsBtn: "लिस्ट ते रुवाड़ में",
    trackerTitle: "आवेदन स्टेटस ट्रैकर",
    trackerSubtitle: "बैंक खाता रे टका हिजुक् तक सब कदम साफ नेल में।",
    notifyTitle: "स्टेटस बदल ले रे खबर एम में",
    notifyDesc: "अधिकारी फॉर्म जांच चाहे मंजूर ले रे तुरंत खबर नामोआ।",
    helpBtnText: "मदद",
    helpTitle: "छात्र मदद केंद्र",
    helpSubtitle: "आमाक् जागर रे आसान जवाब",
    chooseLangLabel: "जागर / भाषा:",
    tapQuestion: "जवाब नाम लागित सवाल रे दाबाव में:",
    askBtn: "कुलि में"
  }
};

const FAQ_DATA = [
  {
    id: "docs",
    q: {
      en: "Which documents do I need?",
      hi: "मुझे कौन-कौन से कागज़ चाहिए?",
      sat: "ᱚᱠᱟ ᱠᱟᱜᱚᱡᱽ ᱠᱚ ᱞᱟᱹᱠᱛᱤᱭᱟ?",
      gon: "कोणते कागद लागतात?",
      bhb: "कई कागज़ जोइए?",
      ta: "என்னென்ன ஆவணங்கள் தேவை?",
      kru: "एका-एका कागज़ चाही?",
      unr: "ओका-ओका कागज लग्गोआ?"
    },
    a: {
      en: "Usually you need 5–6 papers: (1) ST Caste Certificate, (2) Latest Income Certificate (under 6 months old), (3) Previous Marksheet, (4) Aadhaar Card, (5) Aadhaar-linked Bank Passbook, and (6) School/College Bonafide Certificate.",
      hi: "आमतौर पर 5-6 कागज़ चाहिए: (1) ST जाति प्रमाणपत्र, (2) नया आय प्रमाणपत्र (6 महीने से पुराना न हो), (3) पिछली मार्कशीट, (4) आधार कार्ड, (5) आधार से जुड़ा बैंक पासबुक, और (6) कॉलेज/स्कूल बोनाफाइड।",
      sat: "ᱥᱟᱫᱷᱟᱨᱚᱱ ᱛᱮ 5-6 ᱠᱟᱜᱚᱡᱽ ᱞᱟᱹᱠᱛᱤᱭᱟ: ST ᱡᱟᱹᱛᱤ ᱠᱟᱜᱚᱡᱽ, ᱱᱟᱣᱟ ᱟᱭ ᱠᱟᱜᱚᱡᱽ, ᱢᱟᱨᱠᱥᱤᱴ, ᱟᱫᱷᱟᱨ ᱠᱟᱨᱰ, ᱵᱮᱸᱠ ᱯᱟᱥᱵᱩᱠ ᱟᱨ ᱵᱚᱱᱟᱯᱷᱟᱭᱤᱰ।",
      gon: "साधारण 5-6 कागद लागतात: ST जात प्रमाणपत्र, नवीन उत्पन्न दाखला (6 महिन्यांच्या आतला), गुणपत्रक, आधार कार्ड, बँक पासबुक आणि बोनाफाइड।",
      bhb: "सामान्य रीते 5-6 कागज़ जोइए: ST जाति दाखलो, नवो आवक दाखलो, मार्कशीट, आधार कार्ड, बैंक पासबुक अने बोनाफाइड।",
      ta: "பொதுவாக 5–6 ஆவணங்கள் தேவை: (1) ST சாதிச் சான்றிதழ், (2) புதிய வருமானச் சான்றிதழ் (6 மாதங்களுக்குள் எடுத்தது), (3) முந்தைய மதிப்பெண் பட்டியல், (4) ஆதார் அட்டை, (5) ஆதாருடன் இணைந்த வங்கி பாஸ்புக், மற்றும் (6) பள்ளி/கல்லூரி போனஃபைட் சான்றிதழ்.",
      kru: "अक्सर 5-6 कागज़ चाही: (1) ST जाति प्रमाणपत्र, (2) पुना आय प्रमाणपत्र (6 महिना ले पुरना मला), (3) पिछला मार्कशीट, (4) आधार कार्ड, (5) आधार संग्हे जुड़ल बैंक पासबुक, अरा (6) कॉलेज/स्कूल बोनाफाइड।",
      unr: "अक्सर 5-6 कागज लग्गोआ: (1) ST जाति प्रमाणपत्र, (2) नावा आय प्रमाणपत्र (6 चांदू एते पुरना का), (3) तायोम मार्कशीट, (4) आधार कार्ड, (5) आधार ते जोड़ल बैंक पासबुक, अरा (6) कॉलेज/स्कूल बोनाफाइड।"
    }
  },
  {
    id: "rejected",
    q: {
      en: "Why do applications get rejected?",
      hi: "आवेदन क्यों रद्द हो जाते हैं?",
      sat: "ᱟᱨᱫᱟᱥ ᱪᱮᱫᱟᱜ ᱨᱚᱫᱽ ᱦᱩᱭᱩᱜᱼᱟ?",
      gon: "अर्ज का नाकारला जातो?",
      bhb: "अर्जी केम रद्द थाय छे?",
      ta: "விண்ணப்பங்கள் ஏன் நிராகரிக்கப்படுகின்றன?",
      kru: "आवेदन एंदेर्गे रद्द मनि?",
      unr: "आवेदन चिकाते रद्द होना?"
    },
    a: {
      en: "Top 3 reasons: (1) Income certificate is expired, (2) Name spelling differs between Aadhaar and Marksheet, (3) Uploaded photo is blurry. Our Document Checker helps you catch these BEFORE you apply!",
      hi: "3 मुख्य कारण: (1) आय प्रमाणपत्र पुराना है, (2) आधार और मार्कशीट में नाम की स्पेलिंग अलग है, (3) फोटो धुंधली है। हमारा 'दस्तावेज़ जाँच' इन्हें पहले ही पकड़ लेता है!",
      sat: "3 ᱢᱩᱬ ᱠᱟᱨᱚᱱ: (1) ᱢᱟᱨᱮ ᱟᱭ ᱠᱟᱜᱚᱡᱽ, (2) ᱟᱫᱷᱟᱨ ᱟᱨ ᱢᱟᱨᱠᱥᱤᱴ ᱨᱮ ᱧᱩᱛᱩᱢ ᱵᱷᱮᱜᱟᱨ, (3) ᱫᱷᱩᱸᱫᱷᱞᱟᱹ ᱯᱷᱚᱴᱚ।",
      gon: "3 मुख्य कारणे: (1) जुना उत्पन्न दाखला, (2) आधार आणि गुणपत्रकावर नावात फरक, (3) अस्पष्ट फोटो।",
      bhb: "3 मुख्य कारण: (1) जुनो आवक दाखलो, (2) आधार अने मार्कशीट मा नाम अलग, (3) झांखो फोटो।",
      ta: "முக்கிய 3 காரணங்கள்: (1) வருமானச் சான்றிதழ் காலாவதியானது, (2) ஆதார் மற்றும் மதிப்பெண் பட்டியலில் பெயர் எழுத்து வேறுபடுவது, (3) பதிவேற்றிய புகைப்படம் மங்கலாக இருப்பது. விண்ணப்பிக்கும் முன்பே இவற்றைக் கண்டறிய எங்கள் ஆவணச் சரிபார்ப்பு உதவும்!",
      kru: "3 मुख्य कारण: (1) आय प्रमाणपत्र पुरना रही, (2) आधार अरा मार्कशीट नू नामे अलग रही, (3) फोटो धुंधला रही। एंग्है 'कागज़ तैयारी जांच' आवेदन ले पहिले इननी पकड़ई!",
      unr: "3 मुख्य कारण: (1) आय प्रमाणपत्र पुरना मेनाक्आ, (2) आधार अरा मार्कशीट रे नुतुम अलग मेनाक्आ, (3) फोटो धुंधला मेनाक्आ। आबुआक् 'कागज तैयारी जांच' आवेदन सिदा रे नेआ साबाया!"
    }
  },
  {
    id: "bank",
    q: {
      en: "How do I get money directly in bank?",
      hi: "बैंक में पैसे सीधे कैसे आएंगे?",
      sat: "ᱵᱮᱸᱠ ᱨᱮ ᱴᱟᱠᱟ ᱪᱮᱫ ᱞᱮᱠᱟ ᱦᱤᱡᱩᱜᱼᱟ?",
      gon: "बँकेत पैसे थेट कसे येतील?",
      bhb: "बैंक मा पइसा सीधा केवी रीते आवशे?",
      ta: "வங்கிக் கணக்கில் நேரடியாகப் பணம் பெறுவது எப்படி?",
      kru: "बैंक नू टका सीधा एकसे बरऊ?",
      unr: "बैंक रे टका सीधा चिकाते हिजुआ?"
    },
    a: {
      en: "Government sends scholarship via Aadhaar (DBT/PFMS). Visit your bank branch once and ask them to ensure 'NPCI Aadhaar Seeding' is active on your account.",
      hi: "सरकार आधार के ज़रिए (DBT/PFMS) पैसे भेजती है। एक बार बैंक जाकर कहें कि आपके खाते में 'NPCI आधार सीडिंग' चालू कर दें।",
      sat: "ᱥᱚᱨᱠᱟᱨ ᱟᱫᱷᱟᱨ (DBT/PFMS) ᱛᱮ ᱴᱟᱠᱟ ᱵᱷᱮᱡᱟᱭᱟ। ᱵᱮᱸᱠ ᱨᱮ 'NPCI Aadhaar Seeding' ᱪᱟᱹᱞᱩ ᱠᱟᱜ ᱢᱮ।",
      gon: "सरकार आधार (DBT/PFMS) द्वारे पैसे पाठवते। बँकेत जाऊन 'NPCI आधार सीडिंग' चालू करून घ्या।",
      bhb: "सरकार आधार (DBT/PFMS) थी पइसा मोकले छे। बैंक मा जई ने 'NPCI आधार सीडिंग' चालु करावो।",
      ta: "அரசு ஆதார் வழியாக (DBT/PFMS) உதவித்தொகையை அனுப்புகிறது. உங்கள் வங்கிக் கிளைக்கு ஒருமுறை சென்று, உங்கள் கணக்கில் 'NPCI ஆதார் சீடிங்' செயலில் உள்ளதா என உறுதி செய்யுங்கள்.",
      kru: "सरकार आधार ले (DBT/PFMS) टका तैई। ओंड खेप बैंक जा के बाचा कि निंघै खाता नू 'NPCI आधार सीडिंग' चालू नन चिआ।",
      unr: "सरकार आधार ते (DBT/PFMS) टका कुलाया। मिद् दना बैंक ते सेनोक् केयाते काजी में कि आमाक् खाता रे 'NPCI आधार सीडिंग' चालू पे।"
    }
  },
  {
    id: "offline",
    q: {
      en: "Is my data safe on slow internet?",
      hi: "क्या धीमे इंटरनेट पर मेरा डेटा सुरक्षित है?",
      sat: "ᱠᱚᱢ ᱤᱱᱴᱟᱨᱱᱮᱴ ᱨᱮ ᱰᱮᱴᱟ ᱥᱟᱧᱪᱟᱣ ᱛᱟᱦᱮᱸᱱᱟ?",
      gon: "कमी इंटरनेटवर माझा डेटा सुरक्षित आहे का?",
      bhb: "धीमा इंटरनेट मा मारो डेटा सुरक्षित छे?",
      ta: "மெதுவான இணையத்தில் என் தரவு பாதுகாப்பாக இருக்குமா?",
      kru: "धीमा इंटरनेट नू एंग्है डेटा सुरक्षित रई का?",
      unr: "धीमा इंटरनेट रे अञाक् डेटा सुरक्षित ताहेना चि?"
    },
    a: {
      en: "Yes! Everything you fill (profile, document ticks, application status) is saved inside your phone's storage. Even if your network drops, you will not lose your work.",
      hi: "हाँ! आपकी प्रोफ़ाइल, दस्तावेज़ सूची और आवेदन की जानकारी आपके फोन में ही सहेजी जाती है। नेटवर्क जाने पर भी मेहनत बेकार नहीं जाएगी।",
      sat: "ᱦᱚᱸ! ᱟᱢᱟᱜ ᱥᱟᱱᱟᱢ ᱵᱤᱵᱽᱨᱚᱱ ᱟᱢᱟᱜ ᱯᱷᱚᱱ ᱨᱮᱜᱮ ᱥᱟᱧᱪᱟᱣ ᱛᱟᱦᱮᱸᱱᱟ। ᱱᱮᱴᱣᱟᱨᱠ ᱪᱟᱞᱟᱣ ᱞᱮᱱᱠᱷᱟᱱ ᱦᱚᱸ ᱵᱟᱝ ᱟᱫᱚᱜᱼᱟ।",
      gon: "होय! तुमची सर्व माहिती तुमच्या फोनमध्येच जतन राहते। नेटवर्क गेले तरी डेटा हरवणार नाही।",
      bhb: "हा! तमारी बधी माहिती तमारा फोन मा ज साचवाइ जाय छे।",
      ta: "ஆம்! நீங்கள் நிரப்பும் அனைத்தும் (சுயவிவரம், ஆவணத் டிக், விண்ணப்ப நிலை) உங்கள் போனின் சேமிப்பகத்தில் சேமிக்கப்படும். நெட்வொர்க் துண்டிக்கப்பட்டாலும் உங்கள் தகவல்கள் அழியாது.",
      kru: "हाँ! निंघै प्रोफ़ाइल, कागज़ टिक अरा आवेदन के जानकारी निंघै फोन के स्टोरेज नू रक्खआ मनि। नेटवर्क कला ले हूँ निंघै काम मला बगड़ऊ।",
      unr: "हें! आमाक् प्रोफ़ाइल, कागज टिक अरा आवेदन रेयाक् जानकारी आमाक् फोन रेयाक् स्टोरेज रे दोहोयाक्आ। नेटवर्क सेनोक् रेओ आमाक् काम का बगड़ओआ।"
    }
  }
];

/* ==========================================================================
   SECTION 3: LOCALSTORAGE & AUTH / STATE MANAGEMENT
   ========================================================================== */
const STORAGE_KEYS = {
  USERS: "tribalPortal_users",
  SESSION: "tribalPortal_session",
  PROFILES: "tribalPortal_profiles",
  DOCS: "tribalPortal_docChecklist",
  APPS: "tribalPortal_applications",
  LANG: "tribalPortal_lang"
};

let currentView = "login";
let currentEligTab = "eligible";
let selectedSchemeId = null;
let simulatedOtpCode = null;
let simulatedOtpMobile = null;
let activeSpeechButton = null;
let currentSchemeLevelFilter = "ALL";
let expandedSchemeIds = new Set(["post-matric-st"]);
let stagedProfilePhoto = "";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("Storage unavailable", e);
  }
}

function getSession() {
  return loadJSON(STORAGE_KEYS.SESSION, null);
}

function getUserProfile() {
  const session = getSession();
  if (!session) return null;
  const profiles = loadJSON(STORAGE_KEYS.PROFILES, {});
  return profiles[session.userId] || null;
}

function saveUserProfile(profileObj) {
  const session = getSession();
  if (!session) return;
  const profiles = loadJSON(STORAGE_KEYS.PROFILES, {});
  profiles[session.userId] = profileObj;
  saveJSON(STORAGE_KEYS.PROFILES, profiles);
}

function getUserApplications() {
  const session = getSession();
  if (!session) return [];
  const allApps = loadJSON(STORAGE_KEYS.APPS, {});
  return allApps[session.userId] || [];
}

function saveUserApplications(appsList) {
  const session = getSession();
  if (!session) return;
  const allApps = loadJSON(STORAGE_KEYS.APPS, {});
  allApps[session.userId] = appsList;
  saveJSON(STORAGE_KEYS.APPS, allApps);
}

function getUserDocState(schemeId) {
  const session = getSession();
  if (!session) return {};
  const docs = loadJSON(STORAGE_KEYS.DOCS, {});
  const userDocs = docs[session.userId] || {};
  return userDocs[schemeId] || {};
}

function saveUserDocState(schemeId, map) {
  const session = getSession();
  if (!session) return;
  const docs = loadJSON(STORAGE_KEYS.DOCS, {});
  if (!docs[session.userId]) docs[session.userId] = {};
  docs[session.userId][schemeId] = map;
  saveJSON(STORAGE_KEYS.DOCS, docs);
}

/* ==========================================================================
   SECTION 4: LANGUAGE & READ-ALOUD (SPEECH SYNTHESIS)
   ========================================================================== */
function getCurrentLang() {
  return localStorage.getItem(STORAGE_KEYS.LANG) || "en";
}

function t(key) {
  const lang = getCurrentLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

function setLanguage(lang) {
  localStorage.setItem(STORAGE_KEYS.LANG, lang);
  document.getElementById("loginLangSelect").value = lang;
  document.getElementById("headerLangSelect").value = lang;
  document.getElementById("helpLangSelect").value = lang;
  applyTranslations();
  renderHelpQuestions();
  // Re-render active protected view so dynamic text updates cleanly
  if (getSession() && currentView !== "login") {
    renderCurrentView();
  }
  stopReadAloud();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
}

function stopReadAloud() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  if (activeSpeechButton) {
    activeSpeechButton.classList.remove("speaking");
    const spans = activeSpeechButton.querySelectorAll("span");
    if (spans[1]) spans[1].textContent = t("listenBtn");
    activeSpeechButton = null;
  }
}

function getSpeechTextForView(viewName) {
  const lang = getCurrentLang();
  const session = getSession();
  const profile = getUserProfile();

  if (viewName === "login") {
    if (lang === "ta") {
      return "பழங்குடியினர் கல்வி உதவித்தொகை தளத்திற்கு நல்வரவு. தொடர உங்கள் மொபைல் எண் மற்றும் OTP மூலம் உள்நுழையுங்கள், அல்லது புதிய மாணவர் கணக்கை உருவாக்குங்கள். விரைவாகப் பார்க்க டெமோ உள்நுழைவு பொத்தானைத் தட்டுங்கள்.";
    }
    if (lang === "hi" || lang === "kru" || lang === "unr") {
      return "आदिवासी छात्रवृत्ति पोर्टल में आपका स्वागत है। आगे बढ़ने के लिए मोबाइल और ओटीपी से लॉगिन करें, या नया खाता बनाएँ। जल्दी देखने के लिए डेमो लॉगिन बटन दबाएँ।";
    }
    return "Welcome to the Tribal Scholar Portal. Please login with your mobile number and OTP, or create a new student account. For a quick demonstration, tap the Demo Login button.";
  }

  if (viewName === "dashboard") {
    const name = session ? session.name : "Student";
    if (lang === "ta") {
      return `வணக்கம் ${name}. இங்கே உங்கள் முக்கிய படிகள் உள்ளன: அனைத்து ST உதவித்தொகைகள், என் சுயவிவரம், தகுதியைச் சரிபார், மற்றும் விண்ணப்ப நிலை. தொடங்க முதலில் உங்கள் சுயவிவரத்தை ஒருமுறை சேமிக்கவும்.`;
    }
    if (lang === "hi" || lang === "kru" || lang === "unr") {
      return `नमस्ते ${name}। यहाँ तीन आसान विकल्प हैं: मेरी प्रोफ़ाइल, पात्रता जाँचें, और आवेदन ट्रैक करें। शुरू करने के लिए पहले अपनी प्रोफ़ाइल सहेजें।`;
    }
    return `Hello ${name}. Here are your main steps: All Tribal Scholarships, My Profile, Check Eligibility, and Track Application. Start by saving your profile once.`;
  }

  if (viewName === "scholarships") {
    if (lang === "ta") {
      return `பழங்குடியினர் மாணவர்களுக்கான அனைத்து ${SCHEMES.length} கல்வி உதவித்தொகை திட்டங்களும் இங்கே உள்ளன. முழு தகுதி விதிகளையும் தேவையான ஆவணங்களையும் பார்க்க எந்தத் திட்ட அட்டையையும் தட்டுங்கள்.`;
    }
    if (lang === "hi" || lang === "kru" || lang === "unr") {
      return `यहाँ सभी ${SCHEMES.length} आदिवासी छात्रवृत्ति योजनाएँ दी गई हैं। पात्रता नियम और ज़रूरी दस्तावेज़ देखने के लिए किसी भी योजना कार्ड पर टैप करें।`;
    }
    return `Here are all ${SCHEMES.length} current scholarships for Scheduled Tribe students. Tap any scheme card to slide down its full eligibility criteria and necessary documents.`;
  }

  if (viewName === "profile") {
    if (lang === "ta") {
      return "உங்கள் பெயர், மொபைல், மாநிலம், ST பிரிவு, குடும்ப ஆண்டு வருமானம் மற்றும் முந்தைய மதிப்பெண் சதவீதத்தை உள்ளிடுங்கள். பின்னர் சுயவிவரத்தைச் சேமி பொத்தானைத் தட்டுங்கள்.";
    }
    if (lang === "hi" || lang === "kru" || lang === "unr") {
      return "अपना नाम, मोबाइल, राज्य, एसटी वर्ग, परिवार की वार्षिक आय और पिछले अंक भरें। फिर सेव प्रोफ़ाइल बटन दबाएँ।";
    }
    return "Fill your name, mobile, state, ST category, annual family income, and previous marks percentage. Then tap Save Profile to see schemes you qualify for.";
  }

  if (viewName === "eligibility") {
    if (!profile) {
      return "Please save your profile first so we can check your eligible scholarships.";
    }
    const results = evaluateEligibility(profile);
    return `We checked ${SCHEMES.length} scholarships for you. You qualify for ${results.eligible.length} schemes, and do not qualify for ${results.notEligible.length} schemes. Tap any eligible scheme to check your documents.`;
  }

  if (viewName === "documents") {
    return "Tick every document you already have. We also show common rejection reasons like an expired income certificate or name mismatch so your form stays safe.";
  }

  if (viewName === "apply") {
    return "Review your pre-filled profile details, attach your documents or select sample documents for testing, tick the confirmation box, and submit your application.";
  }

  if (viewName === "tracker") {
    const apps = getUserApplications();
    if (apps.length === 0) {
      return "You have not submitted any application yet. Check your eligibility and documents to apply.";
    }
    const latest = apps[0];
    return `Your application for ${latest.schemeName} is currently ${latest.status}. ${latest.rejectionReason ? "Reason: " + latest.rejectionReason : ""}`;
  }

  if (viewName === "help") {
    const ans = document.getElementById("helpAnswerTitle").textContent + ". " + document.getElementById("helpAnswerBody").textContent;
    return ans;
  }

  return "";
}

function toggleReadAloud(viewName, btnEl) {
  if (!("speechSynthesis" in window)) {
    showGlobalAlert("warning", "Voice read-aloud is not supported on this browser.");
    return;
  }

  if (activeSpeechButton === btnEl && window.speechSynthesis.speaking) {
    stopReadAloud();
    return;
  }

  stopReadAloud();

  const text = getSpeechTextForView(viewName);
  if (!text) return;

  const utterance = new SpeechSynthesisUtterance(text);
  const lang = getCurrentLang();
  if (lang === "ta") {
    utterance.lang = "ta-IN";
  } else if (lang === "hi" || lang === "gon" || lang === "bhb" || lang === "kru" || lang === "unr") {
    utterance.lang = "hi-IN";
  } else {
    utterance.lang = "en-IN";
  }
  utterance.rate = 0.95;

  activeSpeechButton = btnEl;
  btnEl.classList.add("speaking");
  const spans = btnEl.querySelectorAll("span");
  if (spans[1]) spans[1].textContent = t("stopBtn");

  utterance.onend = () => stopReadAloud();
  utterance.onerror = () => stopReadAloud();

  window.speechSynthesis.speak(utterance);
}

/* ==========================================================================
   SECTION 5: AUTHENTICATION & PROTECTED ROUTING GUARD
   ========================================================================== */
function showGlobalAlert(type, message) {
  document.getElementById("globalAlertContainer").classList.remove("d-none");
  const box = document.getElementById("globalAlertArea");
  box.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show py-2 px-3 rounded-3 shadow-sm mb-2" role="alert">
      <div class="small fw-semibold">${escapeHtml(message)}</div>
      <button type="button" class="btn-close py-2" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
  document.getElementById("ariaLiveRegion").textContent = message;
}

function clearGlobalAlert() {
  document.getElementById("globalAlertArea").innerHTML = "";
  document.getElementById("globalAlertContainer").classList.add("d-none");
}

function switchLoginMethod(method) {
  const otpForm = document.getElementById("otpLoginForm");
  const passForm = document.getElementById("passwordLoginForm");
  const tabOtp = document.getElementById("tabOtpBtn");
  const tabPass = document.getElementById("tabPassBtn");

  if (method === "otp") {
    otpForm.classList.remove("d-none");
    passForm.classList.add("d-none");
    tabOtp.classList.add("active");
    tabPass.classList.remove("active");
  } else {
    otpForm.classList.add("d-none");
    passForm.classList.remove("d-none");
    tabOtp.classList.remove("active");
    tabPass.classList.add("active");
  }
}

function toggleAuthMode(mode) {
  const loginBox = document.getElementById("loginFormContainer");
  const regBox = document.getElementById("registerFormContainer");
  if (mode === "register") {
    loginBox.classList.add("d-none");
    regBox.classList.remove("d-none");
  } else {
    regBox.classList.add("d-none");
    loginBox.classList.remove("d-none");
  }
}

function sendSimulatedOtp() {
  const mobile = document.getElementById("loginMobile").value.trim();
  const err = document.getElementById("otpError");
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    err.textContent = "Please enter a valid 10-digit Indian mobile number (starts with 6-9).";
    err.classList.remove("d-none");
    return;
  }
  err.classList.add("d-none");
  simulatedOtpCode = "1234";
  simulatedOtpMobile = mobile;
  document.getElementById("otpBox").classList.remove("d-none");
  document.getElementById("verifyOtpBtn").classList.remove("d-none");
  document.getElementById("sendOtpBtn").textContent = "Resend OTP";
  document.getElementById("otpHintText").textContent = `Simulated SMS OTP sent to +91 ${mobile}: Use 1234`;
  document.getElementById("loginOtpInput").value = "1234";
  document.getElementById("loginOtpInput").focus();
}

function submitOtpLogin(e) {
  e.preventDefault();
  const mobile = document.getElementById("loginMobile").value.trim();
  const otp = document.getElementById("loginOtpInput").value.trim();
  const err = document.getElementById("otpError");

  if (!simulatedOtpCode || mobile !== simulatedOtpMobile) {
    err.textContent = "Please tap 'Send OTP' first.";
    err.classList.remove("d-none");
    return;
  }
  if (otp !== simulatedOtpCode) {
    err.textContent = "Wrong OTP. Please enter 1234 (simulated OTP).";
    err.classList.remove("d-none");
    return;
  }
  err.classList.add("d-none");

  const users = loadJSON(STORAGE_KEYS.USERS, []);
  let user = users.find((u) => u.mobile === mobile);
  if (!user) {
    user = {
      userId: "usr_" + mobile,
      name: "Student (" + mobile.slice(-4) + ")",
      mobile: mobile,
      email: "",
      password: ""
    };
    users.push(user);
    saveJSON(STORAGE_KEYS.USERS, users);
  }

  completeLogin(user);
}

function submitPasswordLogin(e) {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const err = document.getElementById("passLoginError");

  if (!username || !password) {
    err.textContent = "Please enter both your mobile/email and password.";
    err.classList.remove("d-none");
    return;
  }

  const users = loadJSON(STORAGE_KEYS.USERS, []);
  const found = users.find(
    (u) => (u.mobile === username || (u.email && u.email.toLowerCase() === username.toLowerCase())) && u.password === password
  );

  if (!found) {
    err.textContent = "Account not found or wrong password. Try Demo Login or register as a new student.";
    err.classList.remove("d-none");
    return;
  }

  err.classList.add("d-none");
  completeLogin(found);
}

function submitRegistration(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const mobile = document.getElementById("regMobile").value.trim();
  const pass = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirmPassword").value;
  const err = document.getElementById("registerError");

  if (name.length < 2) {
    err.textContent = "Please write your full name.";
    err.classList.remove("d-none");
    return;
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    err.textContent = "Please enter a valid 10-digit mobile number.";
    err.classList.remove("d-none");
    return;
  }
  if (pass.length < 4) {
    err.textContent = "Create a password with at least 4 characters.";
    err.classList.remove("d-none");
    return;
  }
  if (pass !== confirm) {
    err.textContent = "Both passwords do not match. Please type again.";
    err.classList.remove("d-none");
    return;
  }

  const users = loadJSON(STORAGE_KEYS.USERS, []);
  if (users.some((u) => u.mobile === mobile)) {
    err.textContent = "This mobile number is already registered. Please go back and Login.";
    err.classList.remove("d-none");
    return;
  }

  const newUser = {
    userId: "usr_" + mobile,
    name: name,
    mobile: mobile,
    email: "",
    password: pass
  };
  users.push(newUser);
  saveJSON(STORAGE_KEYS.USERS, users);
  err.classList.add("d-none");

  completeLogin(newUser, "Account created! Welcome, " + name + ".");
}

function handleDemoLogin() {
  const demoUser = {
    userId: "usr_demo_st",
    name: "Ananya Oraon",
    mobile: "9876543210",
    email: "ananya.st@demo.in",
    password: "demo",
    isDemo: true
  };

  const users = loadJSON(STORAGE_KEYS.USERS, []);
  if (!users.some((u) => u.userId === demoUser.userId)) {
    users.push(demoUser);
    saveJSON(STORAGE_KEYS.USERS, users);
  }

  saveJSON(STORAGE_KEYS.SESSION, demoUser);

  // Pre-fill realistic ST student profile (₹2L income, 75%, UG) if not already customized
  const existingProfile = getUserProfile();
  if (!existingProfile) {
    saveUserProfile({
      name: "Ananya Oraon",
      mobile: "9876543210",
      state: "Jharkhand",
      category: "ST",
      income: 200000,
      marks: 75,
      courseLevel: "UG",
      bankName: "State Bank of India",
      bankAcc: "39012348891",
      ifsc: "SBIN0001420",
      aadhaarSeeded: true,
      updatedAt: new Date().toISOString()
    });
  }

  enterAuthenticatedShell();
  navigateTo("dashboard");
  showGlobalAlert("success", "Demo Mode active! Logged in as Ananya Oraon (ST, ₹2.0L income, 75%, UG).");
}

function completeLogin(user, customMsg) {
  saveJSON(STORAGE_KEYS.SESSION, user);
  enterAuthenticatedShell();
  navigateTo("dashboard");
  showGlobalAlert("success", customMsg || `Welcome back, ${user.name}!`);
}

function logoutUser() {
  stopReadAloud();
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  clearGlobalAlert();
  showLoginScreen();
}

function showLoginScreen() {
  currentView = "login";
  document.body.classList.remove("authenticated-body");
  document.getElementById("appHeader").classList.add("d-none");
  document.getElementById("protectedShell").classList.add("d-none");
  document.getElementById("floatingHelpBtn").classList.add("d-none");
  document.getElementById("view-login").classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function enterAuthenticatedShell() {
  document.body.classList.add("authenticated-body");
  document.getElementById("view-login").classList.add("d-none");
  document.getElementById("appHeader").classList.remove("d-none");
  document.getElementById("protectedShell").classList.remove("d-none");
  document.getElementById("floatingHelpBtn").classList.remove("d-none");
}

/* Protected navigation guard: ALWAYS redirects to Login if not authenticated */
function navigateTo(viewName) {
  stopReadAloud();
  clearGlobalAlert();

  const session = getSession();
  if (!session) {
    showLoginScreen();
    showGlobalAlert("warning", "Please login first to open your scholarship account.");
    return;
  }

  // Dependency guards:
  if ((viewName === "documents" || viewName === "apply") && !getUserProfile()) {
    showGlobalAlert("warning", "Please save your profile first.");
    viewName = "profile";
  }

  if ((viewName === "documents" || viewName === "apply") && !selectedSchemeId) {
    const prof = getUserProfile();
    const evalRes = prof ? evaluateEligibility(prof) : { eligible: [] };
    if (evalRes.eligible.length > 0) {
      selectedSchemeId = evalRes.eligible[0].scheme.id;
    } else {
      showGlobalAlert("warning", "Please check your eligible schemes first and choose a scheme.");
      viewName = "eligibility";
    }
  }

  currentView = viewName;

  // Hide all protected views and show requested one
  document.querySelectorAll(".portal-view").forEach((el) => el.classList.add("d-none"));
  const targetEl = document.getElementById("view-" + viewName);
  if (targetEl) {
    targetEl.classList.remove("d-none");
  }

  updateStepChips(viewName);
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateStepChips(activeView) {
  const profileSaved = !!getUserProfile();
  const apps = getUserApplications();
  const map = {
    dashboard: document.getElementById("navChip-dashboard"),
    scholarships: document.getElementById("navChip-scholarships"),
    profile: document.getElementById("navChip-profile"),
    eligibility: document.getElementById("navChip-eligibility"),
    documents: document.getElementById("navChip-documents"),
    tracker: document.getElementById("navChip-tracker")
  };

  Object.entries(map).forEach(([key, el]) => {
    if (!el) return;
    el.classList.remove("current", "completed");
    if (key === activeView || (activeView === "apply" && key === "documents")) {
      el.classList.add("current");
    } else if (key === "profile" && profileSaved) {
      el.classList.add("completed");
    } else if (key === "tracker" && apps.length > 0) {
      el.classList.add("completed");
    }
  });
}

function renderCurrentView() {
  switch (currentView) {
    case "dashboard": renderDashboard(); break;
    case "scholarships": renderAllScholarshipsView(); break;
    case "profile": renderProfileForm(); break;
    case "eligibility": renderEligibilityView(); break;
    case "documents": renderDocumentsView(); break;
    case "apply": renderApplyView(); break;
    case "tracker": renderTrackerView(); break;
  }
}

/* ==========================================================================
   SECTION 5B: ALL TRIBAL SCHOLARSHIPS (SLIDE-DOWN VIEW + NECESSARY DOCS)
   ========================================================================== */
function setSchemeLevelFilter(level) {
  currentSchemeLevelFilter = level;
  document.querySelectorAll("#schemeLevelFilterBar .step-chip").forEach((btn) => {
    btn.classList.toggle("current", btn.getAttribute("data-level") === level);
  });
  renderAllScholarshipsView();
}

function toggleSchemeAccordion(schemeId) {
  if (expandedSchemeIds.has(schemeId)) {
    expandedSchemeIds.delete(schemeId);
  } else {
    expandedSchemeIds.add(schemeId);
  }
  const card = document.getElementById("schemeAcc_" + schemeId);
  const trigger = document.getElementById("schemeTrigger_" + schemeId);
  if (card) {
    const isOpen = expandedSchemeIds.has(schemeId);
    card.classList.toggle("open", isOpen);
    if (trigger) trigger.setAttribute("aria-expanded", String(isOpen));
  }
}

function expandAllScholarships(expand) {
  if (expand) {
    SCHEMES.forEach((s) => expandedSchemeIds.add(s.id));
  } else {
    expandedSchemeIds.clear();
  }
  renderAllScholarshipsView();
}

function renderAllScholarshipsView() {
  const searchEl = document.getElementById("schemeSearchInput");
  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
  const profile = getUserProfile();

  const filtered = SCHEMES.filter((s) => {
    const matchesLevel = currentSchemeLevelFilter === "ALL" || s.allowedLevels.includes(currentSchemeLevelFilter);
    const matchesSearch =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.benefit.toLowerCase().includes(query) ||
      s.provider.toLowerCase().includes(query) ||
      s.summary.toLowerCase().includes(query);
    return matchesLevel && matchesSearch;
  });

  const listEl = document.getElementById("allScholarshipsAccordionList");
  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="portal-card text-center py-4">
        <div class="fs-2 mb-2">🔍</div>
        <div class="fw-bold mb-1">No matching scholarships found</div>
        <div class="small text-muted">Try clearing your search or selecting "All Levels".</div>
      </div>
    `;
  } else {
    let evalMap = {};
    if (profile) {
      const evalResult = evaluateEligibility(profile);
      evalResult.eligible.forEach((item) => { evalMap[item.scheme.id] = item; });
      evalResult.notEligible.forEach((item) => { evalMap[item.scheme.id] = item; });
    }

    listEl.innerHTML = filtered.map((s) => {
      const isOpen = expandedSchemeIds.has(s.id);
      const matchItem = evalMap[s.id];
      const matchBadge = matchItem
        ? (matchItem.passed
            ? `<span class="status-pill status-green">✓ You Qualify</span>`
            : `<span class="status-pill status-grey">Criteria Check</span>`)
        : `<span class="status-pill status-orange">ST Scheme</span>`;

      const docsChecklistHtml = s.requiredDocs.map((doc) => `
        <div class="col-12 col-sm-6">
          <div class="doc-guide-item small">
            <span class="text-success fw-bold">✓</span>
            <span>${escapeHtml(doc)}</span>
          </div>
        </div>
      `).join("");

      return `
        <article id="schemeAcc_${s.id}" class="scheme-accordion-card ${isOpen ? "open" : ""}">
          <button
            type="button"
            id="schemeTrigger_${s.id}"
            class="scheme-accordion-trigger"
            aria-expanded="${isOpen}"
            aria-controls="schemePanel_${s.id}"
            onclick="toggleSchemeAccordion('${s.id}')"
          >
            <div class="d-flex justify-content-between align-items-start gap-2">
              <div class="flex-grow-1">
                <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                  <span class="badge rounded-pill" style="background: var(--green-soft); color: var(--green-forest); border: 1px solid var(--green-border);">
                    ${escapeHtml(s.categoryTag || s.provider)}
                  </span>
                  ${matchBadge}
                </div>
                <h2 class="h5 fw-bold mb-1" style="color: var(--green-forest);">${escapeHtml(s.name)}</h2>
                <p class="small text-muted mb-2">${escapeHtml(s.summary)}</p>
                <div class="d-flex flex-wrap gap-2 small">
                  <span class="badge bg-light text-dark border px-2 py-1">💰 ${escapeHtml(s.benefit)}</span>
                  <span class="badge bg-light text-dark border px-2 py-1">📅 Deadline: ${escapeHtml(s.deadline)}</span>
                </div>
              </div>
              <div class="d-flex flex-column align-items-end gap-1">
                <span class="scheme-chevron" aria-hidden="true">▼</span>
                <span class="small fw-semibold text-muted d-none d-sm-inline" style="font-size: 0.72rem;">Details</span>
              </div>
            </div>
          </button>

          <div id="schemePanel_${s.id}" class="scheme-slide-panel">
            <div class="scheme-slide-inner">
              <div class="scheme-slide-body pt-3">
                <!-- Eligibility Criteria Grid -->
                <div class="small fw-bold text-uppercase mb-2" style="color: var(--green-mid); letter-spacing: 0.03em;">
                  ✅ Eligibility Criteria
                </div>
                <div class="row g-2 mb-3">
                  <div class="col-6 col-md-3">
                    <div class="criteria-tile">
                      <div class="small text-muted">Category</div>
                      <div class="fw-bold small" style="color: var(--green-forest);">Scheduled Tribe (ST)</div>
                    </div>
                  </div>
                  <div class="col-6 col-md-3">
                    <div class="criteria-tile">
                      <div class="small text-muted">Annual Income Limit</div>
                      <div class="fw-bold small" style="color: var(--green-forest);">Up to ${formatRupees(s.maxIncome)}</div>
                    </div>
                  </div>
                  <div class="col-6 col-md-3">
                    <div class="criteria-tile">
                      <div class="small text-muted">Minimum Marks</div>
                      <div class="fw-bold small" style="color: var(--green-forest);">${s.minMarks === 0 ? "Pass in prev exam" : s.minMarks + "% or above"}</div>
                    </div>
                  </div>
                  <div class="col-6 col-md-3">
                    <div class="criteria-tile">
                      <div class="small text-muted">Course Levels</div>
                      <div class="fw-bold small" style="color: var(--green-forest);">${escapeHtml(s.allowedLevels.join(", "))}</div>
                    </div>
                  </div>
                </div>

                ${matchItem && !matchItem.passed ? `
                  <div class="p-2 rounded-3 mb-3 small" style="background: var(--red-soft); border: 1px solid #FECACA; color: #991B1B;">
                    <strong>Your Profile Note:</strong> ${escapeHtml(matchItem.reasons.join(" "))}
                  </div>
                ` : ""}

                <!-- Necessary Documents -->
                <div class="small fw-bold text-uppercase mb-2" style="color: var(--green-mid); letter-spacing: 0.03em;">
                  📄 Necessary Documents Needed (${s.requiredDocs.length})
                </div>
                <div class="row g-2 mb-3">
                  ${docsChecklistHtml}
                </div>

                <div class="d-grid d-sm-flex gap-2">
                  <button type="button" class="btn btn-tribal-primary btn-sm flex-grow-1" onclick="openDocChecker('${s.id}')">
                    📋 Check Document Readiness
                  </button>
                  <button type="button" class="btn btn-tribal-outline btn-sm" onclick="navigateTo('eligibility')">
                    ✅ Check My Eligibility
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  renderNecessaryDocsGuide();
  const allLevelsCount = document.getElementById("allLevelsCount");
  if (allLevelsCount) allLevelsCount.textContent = String(SCHEMES.length);
}

function renderNecessaryDocsGuide() {
  const grid = document.getElementById("necessaryDocsGuideGrid");
  if (!grid) return;
  grid.innerHTML = ESSENTIAL_DOCUMENTS.map((doc) => `
    <div class="col-12 col-md-6">
      <div class="doc-guide-item h-100">
        <span class="fs-5" aria-hidden="true">${doc.icon}</span>
        <div>
          <div class="fw-bold small" style="color: var(--green-forest);">${escapeHtml(doc.title)}</div>
          <div class="small text-muted">${escapeHtml(doc.tip)}</div>
        </div>
      </div>
    </div>
  `).join("");
}

/* ==========================================================================
   SECTION 6: DASHBOARD RENDERER
   ========================================================================== */
function renderDashboard() {
  const session = getSession();
  const profile = getUserProfile();
  const apps = getUserApplications();

  document.getElementById("dashGreeting").textContent = `${t("helloWord")}, ${session.name}`;
  const activeSchemesBadge = document.getElementById("dashActiveSchemesBadge");
  if (activeSchemesBadge) {
    activeSchemesBadge.textContent = `${SCHEMES.length} Active Schemes`;
  }

  // Show uploaded student photo on Dashboard avatar if available
  const avatarEl = document.getElementById("dashStudentAvatar");
  if (avatarEl) {
    if (profile && profile.photoDataUrl) {
      avatarEl.innerHTML = `<img src="${profile.photoDataUrl}" alt="${escapeHtml(session.name)} photo">`;
    } else {
      avatarEl.textContent = "👤";
    }
  }

  // Profile Badge
  const profBadge = document.getElementById("dashProfileBadge");
  if (profile) {
    profBadge.className = "status-pill status-green";
    profBadge.textContent = "Saved ✓";
  } else {
    profBadge.className = "status-pill status-orange";
    profBadge.textContent = "Fill now";
  }

  // Eligibility Badge
  const eligBadge = document.getElementById("dashEligibleBadge");
  if (profile) {
    const res = evaluateEligibility(profile);
    if (res.eligible.length > 0) {
      eligBadge.className = "status-pill status-green";
      eligBadge.textContent = `${res.eligible.length} Eligible`;
    } else {
      eligBadge.className = "status-pill status-red";
      eligBadge.textContent = "0 Eligible";
    }
  } else {
    eligBadge.className = "status-pill status-grey";
    eligBadge.textContent = "Save profile";
  }

  // Tracker Badge & Quick Summary Card
  const trackBadge = document.getElementById("dashTrackerBadge");
  const summaryCard = document.getElementById("dashStatusSummaryCard");

  if (apps.length > 0) {
    const latest = apps[0];
    const statusInfo = getStatusVisual(latest.status);
    trackBadge.className = `status-pill ${statusInfo.pillClass}`;
    trackBadge.textContent = latest.status;

    summaryCard.innerHTML = `
      <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
        <div>
          <div class="small text-muted fw-semibold">Latest Application (#${escapeHtml(latest.id)})</div>
          <h2 class="h6 fw-bold mb-1">${escapeHtml(latest.schemeName)}</h2>
          <div class="small text-muted">Applied on ${escapeHtml(latest.submittedDate)}</div>
          ${latest.status === "Rejected" ? `<div class="mt-2 p-2 rounded-2 small text-danger fw-semibold" style="background: var(--red-soft);">Reason: ${escapeHtml(latest.rejectionReason)}</div>` : ""}
        </div>
        <div class="d-flex flex-column align-items-end gap-2">
          <span class="status-pill ${statusInfo.pillClass}">${statusInfo.icon} ${escapeHtml(latest.status)}</span>
          <button type="button" class="btn btn-sm btn-tribal-outline" onclick="navigateTo('tracker')">View Full Status →</button>
        </div>
      </div>
    `;
  } else if (profile) {
    const res = evaluateEligibility(profile);
    trackBadge.className = "status-pill status-grey";
    trackBadge.textContent = "Not started";
    summaryCard.innerHTML = `
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <div class="fw-bold" style="color: var(--green-deep);">Great! Your profile is ready.</div>
          <div class="small text-muted">You qualify for <strong>${res.eligible.length}</strong> scholarship(s). Check documents and apply in 2 minutes.</div>
        </div>
        <button type="button" class="btn btn-tribal-primary" onclick="navigateTo('eligibility')">
          See Eligible Schemes →
        </button>
      </div>
    `;
  } else {
    trackBadge.className = "status-pill status-grey";
    trackBadge.textContent = "Not started";
    summaryCard.innerHTML = `
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <div class="fw-bold" style="color: var(--orange-text);">Step 1: Tell us about yourself</div>
          <div class="small text-muted">Save your profile once to unlock your matching scholarships.</div>
        </div>
        <button type="button" class="btn btn-tribal-accent" onclick="navigateTo('profile')">
          Fill Profile Now →
        </button>
      </div>
    `;
  }
}

/* ==========================================================================
   SECTION 7: ONE-TIME PROFILE FORM
   ========================================================================== */
function formatRupees(val) {
  const n = Number(val) || 0;
  return "₹" + n.toLocaleString("en-IN");
}

function syncIncomeInputs(val) {
  const numInput = document.getElementById("profIncome");
  const slider = document.getElementById("profIncomeSlider");
  const badge = document.getElementById("incomeReadableDisplay");
  numInput.value = val;
  slider.value = Math.min(1000000, Math.max(0, Number(val) || 0));
  const lakhs = ((Number(val) || 0) / 100000).toFixed(2).replace(/\.00$/, "");
  badge.textContent = `${formatRupees(val)} (${lakhs} Lakh)`;
}

function renderProfileForm() {
  const session = getSession();
  const profile = getUserProfile();

  document.getElementById("profName").value = (profile && profile.name) || session.name || "";
  document.getElementById("profMobile").value = (profile && profile.mobile) || session.mobile || "";
  document.getElementById("profState").value = (profile && profile.state) || "Jharkhand";
  document.getElementById("profCategory").value = (profile && profile.category) || "ST";
  syncIncomeInputs(profile && profile.income !== undefined ? profile.income : 200000);
  document.getElementById("profMarks").value = profile && profile.marks !== undefined ? profile.marks : "";
  document.getElementById("profCourseLevel").value = (profile && profile.courseLevel) || "UG";
  document.getElementById("profBankName").value = (profile && profile.bankName) || "";
  document.getElementById("profBankAcc").value = (profile && profile.bankAcc) || "";
  document.getElementById("profIfsc").value = (profile && profile.ifsc) || "";
  document.getElementById("profAadhaarSeeded").checked = !!(profile && profile.aadhaarSeeded);

  stagedProfilePhoto = (profile && profile.photoDataUrl) || "";
  renderProfilePhotoPreview();

  // Clear old errors
  document.querySelectorAll("[id^='err-']").forEach((el) => el.classList.add("d-none"));
  document.getElementById("profileFormErrorSummary").classList.add("d-none");
}

function renderProfilePhotoPreview() {
  const preview = document.getElementById("profPhotoPreview");
  const removeBtn = document.getElementById("removePhotoBtn");
  const statusEl = document.getElementById("profPhotoStatus");
  if (!preview) return;

  if (stagedProfilePhoto) {
    preview.innerHTML = `<img src="${stagedProfilePhoto}" alt="Student passport photo">`;
    if (removeBtn) removeBtn.classList.remove("d-none");
    if (statusEl) {
      statusEl.textContent = "✓ Photo ready and will be saved with your profile.";
      statusEl.classList.remove("d-none");
    }
  } else {
    preview.innerHTML = `
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="4" fill="#059669" opacity="0.85"/>
        <path d="M4 20C4 16.5 7.5 14 12 14C16.5 14 20 16.5 20 20" stroke="#059669" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
    if (removeBtn) removeBtn.classList.add("d-none");
    if (statusEl) statusEl.classList.add("d-none");
  }
}

function handleProfilePhotoSelect(inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showGlobalAlert("warning", "Please pick an image file (JPG or PNG) for your student photo.");
    return;
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      // Resize photo cleanly to max 240x240 so localStorage stays super light
      const maxDim = 240;
      let w = img.width;
      let h = img.height;
      if (w > h && w > maxDim) {
        h = Math.round((h * maxDim) / w);
        w = maxDim;
      } else if (h >= w && h > maxDim) {
        w = Math.round((w * maxDim) / h);
        h = maxDim;
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      stagedProfilePhoto = canvas.toDataURL("image/jpeg", 0.78);
      renderProfilePhotoPreview();
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function useSampleStudentPhoto() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#065F46"/><stop offset="100%" stop-color="#10B981"/></linearGradient></defs>
    <rect width="240" height="240" fill="url(#g)"/>
    <circle cx="120" cy="92" r="42" fill="#FDE68A"/>
    <path d="M52 220 C52 162 188 162 188 220" fill="#ECFDF5"/>
    <circle cx="106" cy="88" r="4" fill="#1F2937"/><circle cx="134" cy="88" r="4" fill="#1F2937"/>
    <path d="M108 106 Q120 116 132 106" stroke="#9A3412" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  </svg>`;
  stagedProfilePhoto = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  renderProfilePhotoPreview();
}

function removeProfilePhoto() {
  stagedProfilePhoto = "";
  const inputEl = document.getElementById("profPhotoInput");
  if (inputEl) inputEl.value = "";
  renderProfilePhotoPreview();
}

function saveProfileForm(e) {
  e.preventDefault();
  const name = document.getElementById("profName").value.trim();
  const mobile = document.getElementById("profMobile").value.trim();
  const state = document.getElementById("profState").value;
  const category = document.getElementById("profCategory").value;
  const incomeRaw = document.getElementById("profIncome").value.trim();
  const marksRaw = document.getElementById("profMarks").value.trim();
  const courseLevel = document.getElementById("profCourseLevel").value;
  const bankName = document.getElementById("profBankName").value.trim();
  const bankAcc = document.getElementById("profBankAcc").value.trim();
  const ifsc = document.getElementById("profIfsc").value.trim().toUpperCase();
  const aadhaarSeeded = document.getElementById("profAadhaarSeeded").checked;

  // Clear previous error states
  document.querySelectorAll("[id^='err-']").forEach((el) => el.classList.add("d-none"));
  const summaryErr = document.getElementById("profileFormErrorSummary");
  summaryErr.classList.add("d-none");

  const errors = [];

  if (name.length < 2) {
    showFieldError("err-profName", "Please enter your full name.");
    errors.push("Name is missing.");
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    showFieldError("err-profMobile", "Enter a valid 10-digit mobile number.");
    errors.push("Mobile number must be 10 digits.");
  }

  const income = Number(incomeRaw);
  if (incomeRaw === "" || isNaN(income) || income < 0) {
    showFieldError("err-profIncome", "Income cannot be blank or negative. Enter 0 or more.");
    errors.push("Valid annual income is required (cannot be negative).");
  }

  const marks = Number(marksRaw);
  if (marksRaw === "" || isNaN(marks) || marks < 0 || marks > 100) {
    showFieldError("err-profMarks", "Please enter marks between 0% and 100%.");
    errors.push("Marks % must be between 0 and 100.");
  }

  if (errors.length > 0) {
    summaryErr.textContent = "Please fix these before saving: " + errors.join(" ");
    summaryErr.classList.remove("d-none");
    return;
  }

  const profileObj = {
    name,
    mobile,
    state,
    category,
    income,
    marks,
    courseLevel,
    bankName,
    bankAcc,
    ifsc,
    aadhaarSeeded,
    photoDataUrl: stagedProfilePhoto,
    updatedAt: new Date().toISOString()
  };

  saveUserProfile(profileObj);

  // Keep session display name updated
  const session = getSession();
  if (session) {
    session.name = name;
    saveJSON(STORAGE_KEYS.SESSION, session);
  }

  navigateTo("eligibility");
  showGlobalAlert("success", "Profile saved on this device! Here are your scholarship matches.");
}

function showFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = msg;
    el.classList.remove("d-none");
  }
}

/* ==========================================================================
   SECTION 8: ELIGIBILITY ENGINE (CORE ALGORITHM + PLAIN-LANGUAGE REASONS)
   ========================================================================== */
function evaluateEligibility(profile) {
  const eligible = [];
  const notEligible = [];

  // Step 1: Must be ST (as defined in algorithm flowchart)
  if (profile.category !== "ST") {
    SCHEMES.forEach((scheme) => {
      notEligible.push({
        scheme,
        passed: false,
        reasons: [`Category must be ST (Scheduled Tribe). Your saved category is ${profile.category}.`]
      });
    });
    return { isSt: false, eligible, notEligible };
  }

  // Step 2: Check each scheme's rules: income <= limit, marks >= min, level allowed
  SCHEMES.forEach((scheme) => {
    const failedReasons = [];
    const passedReasons = [];

    passedReasons.push("Category is ST ✓");

    if (profile.income <= scheme.maxIncome) {
      passedReasons.push(`Income ${formatRupees(profile.income)} is within limit (${formatRupees(scheme.maxIncome)}) ✓`);
    } else {
      failedReasons.push(`Family income too high: Your income is ${formatRupees(profile.income)}, but limit is ${formatRupees(scheme.maxIncome)}.`);
    }

    if (profile.marks >= scheme.minMarks) {
      passedReasons.push(
        scheme.minMarks === 0
          ? `Pass marks requirement met (${profile.marks}%) ✓`
          : `Marks ${profile.marks}% meets minimum ${scheme.minMarks}% ✓`
      );
    } else {
      failedReasons.push(`Marks too low: You have ${profile.marks}%, minimum needed is ${scheme.minMarks}%.`);
    }

    if (scheme.allowedLevels.includes(profile.courseLevel)) {
      passedReasons.push(`Course level (${profile.courseLevel}) is covered ✓`);
    } else {
      failedReasons.push(`Course level mismatch: This scheme is for ${scheme.allowedLevels.join(" / ")} students, and your level is ${profile.courseLevel}.`);
    }

    if (failedReasons.length === 0) {
      eligible.push({ scheme, passed: true, reasons: passedReasons });
    } else {
      notEligible.push({ scheme, passed: false, reasons: failedReasons });
    }
  });

  return { isSt: true, eligible, notEligible };
}

function setEligTab(tab) {
  currentEligTab = tab;
  ["eligible", "notEligible", "all"].forEach((tName) => {
    const btn = document.getElementById("eligTab-" + tName);
    if (btn) btn.classList.toggle("active", tName === tab);
  });
  renderEligibilityView();
}

function renderEligibilityView() {
  const profile = getUserProfile();
  const snapshotEl = document.getElementById("eligProfileSnapshot");
  const warnEl = document.getElementById("nonStWarningBanner");
  const listEl = document.getElementById("eligibilityListContainer");

  if (!profile) {
    snapshotEl.innerHTML = `<span>No profile saved yet.</span>`;
    warnEl.classList.add("d-none");
    document.getElementById("countEligible").textContent = "0";
    document.getElementById("countNotEligible").textContent = "0";
    document.getElementById("countAll").textContent = String(SCHEMES.length);
    listEl.innerHTML = `
      <div class="text-center p-4 border rounded-3 bg-light">
        <p class="fw-bold mb-2">Please save your profile first</p>
        <p class="small text-muted mb-3">Once you enter your category, income, marks, and course, we will show your exact matches.</p>
        <button type="button" class="btn btn-tribal-primary" onclick="navigateTo('profile')">Fill Profile Now →</button>
      </div>
    `;
    return;
  }

  snapshotEl.innerHTML = `
    <div>
      <strong>${escapeHtml(profile.category)}</strong> •
      Income: <strong>${formatRupees(profile.income)}</strong> •
      Marks: <strong>${escapeHtml(String(profile.marks))}%</strong> •
      Level: <strong>${escapeHtml(profile.courseLevel)}</strong> (${escapeHtml(profile.state)})
    </div>
    <button type="button" class="btn btn-sm btn-tribal-outline" onclick="navigateTo('profile')">✏️ Edit Profile</button>
  `;

  const result = evaluateEligibility(profile);
  document.getElementById("countEligible").textContent = String(result.eligible.length);
  document.getElementById("countNotEligible").textContent = String(result.notEligible.length);
  document.getElementById("countAll").textContent = String(SCHEMES.length);

  if (!result.isSt) {
    warnEl.innerHTML = `<strong>Category is ${escapeHtml(profile.category)} (Not ST):</strong> All schemes on this tribal portal require ST (Scheduled Tribe) category. If you are an ST student, edit your profile and choose ST.`;
    warnEl.classList.remove("d-none");
  } else {
    warnEl.classList.add("d-none");
  }

  let itemsToRender = [];
  if (currentEligTab === "eligible") itemsToRender = result.eligible;
  else if (currentEligTab === "notEligible") itemsToRender = result.notEligible;
  else itemsToRender = [...result.eligible, ...result.notEligible];

  if (itemsToRender.length === 0) {
    listEl.innerHTML = `
      <div class="text-center p-4 border rounded-3 bg-light">
        <p class="fw-bold mb-1">No schemes in this tab.</p>
        <p class="small text-muted mb-0">Try checking the "Not Eligible" or "All" tab to see exact reasons.</p>
      </div>
    `;
    return;
  }

  const apps = getUserApplications();

  listEl.innerHTML = itemsToRender.map((item) => {
    const s = item.scheme;
    const existingApp = apps.find((a) => a.schemeId === s.id);
    const badgeHtml = item.passed
      ? `<span class="status-pill status-green">✅ Eligible</span>`
      : `<span class="status-pill status-red">❌ Not Eligible</span>`;

    const reasonBoxHtml = item.passed
      ? `<div class="p-2 rounded-3 mb-3 small" style="background: #F0FBF4; border: 1px solid #BCE5CB; color: #0F5132;">
           <div class="fw-bold mb-1">Why you qualify:</div>
           <ul class="mb-0 ps-3">${item.reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
         </div>`
      : `<div class="p-2 rounded-3 mb-3 small" style="background: var(--red-soft); border: 1px solid #F5C2C7; color: #842029;">
           <div class="fw-bold mb-1">Why you do not qualify:</div>
           <ul class="mb-0 ps-3">${item.reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
         </div>`;

    const docsHtml = s.requiredDocs.map((d) => `<span class="badge bg-light text-dark border me-1 mb-1">${escapeHtml(d)}</span>`).join("");

    const actionBtnHtml = item.passed
      ? (existingApp
          ? `<div class="d-flex flex-wrap gap-2">
               <button type="button" class="btn btn-tribal-primary flex-grow-1" onclick="navigateTo('tracker')">📍 Track Submitted Form (${escapeHtml(existingApp.status)})</button>
             </div>`
          : `<button type="button" class="btn btn-tribal-primary w-100" onclick="openDocChecker('${s.id}')">
               📋 Document Readiness Checker →
             </button>`)
      : "";

    return `
      <article class="border rounded-4 p-3 mb-3 bg-white shadow-sm">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
          <div>
            <h2 class="h5 fw-bold mb-1" style="color: var(--green-deep);">${escapeHtml(s.name)}</h2>
            <div class="small text-muted">${escapeHtml(s.provider)}</div>
          </div>
          ${badgeHtml}
        </div>
        <p class="small mb-2">${escapeHtml(s.summary)}</p>
        <div class="row g-2 small mb-2">
          <div class="col-12 col-sm-7">
            <div class="p-2 rounded-2 bg-light border"><strong>💰 Benefit:</strong> ${escapeHtml(s.benefit)}</div>
          </div>
          <div class="col-12 col-sm-5">
            <div class="p-2 rounded-2 bg-light border"><strong>📅 Deadline:</strong> ${escapeHtml(s.deadline)}</div>
          </div>
        </div>
        <div class="mb-2">
          <div class="small fw-semibold mb-1">📄 Required Documents:</div>
          <div>${docsHtml}</div>
        </div>
        ${reasonBoxHtml}
        ${actionBtnHtml}
      </article>
    `;
  }).join("");
}

/* ==========================================================================
   SECTION 9: DOCUMENT READINESS CHECKER
   ========================================================================== */
function openDocChecker(schemeId) {
  selectedSchemeId = schemeId;
  navigateTo("documents");
}

function renderDocumentsView() {
  const scheme = SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];
  selectedSchemeId = scheme.id;

  document.getElementById("docSelectedSchemeBox").innerHTML = `
    <div class="small text-muted fw-semibold">Selected Scholarship:</div>
    <div class="h6 fw-bold mb-1" style="color: var(--green-deep);">${escapeHtml(scheme.name)}</div>
    <div class="small">Benefit: ${escapeHtml(scheme.benefit)} • Deadline: ${escapeHtml(scheme.deadline)}</div>
  `;

  const savedDocMap = getUserDocState(scheme.id);
  const profile = getUserProfile();
  // Auto-mark Student Passport Photo ready if already uploaded in Profile
  if (profile && profile.photoDataUrl && savedDocMap["Student Passport Photo"] === undefined) {
    savedDocMap["Student Passport Photo"] = true;
    saveUserDocState(scheme.id, savedDocMap);
  }
  const container = document.getElementById("docChecklistContainer");

  container.innerHTML = scheme.requiredDocs.map((docName, idx) => {
    const checked = !!savedDocMap[docName];
    const safeId = "docChk_" + idx;
    return `
      <label class="doc-check-item ${checked ? "checked" : ""}" for="${safeId}">
        <input type="checkbox" id="${safeId}" ${checked ? "checked" : ""} onchange="toggleDocCheck('${scheme.id}', '${escapeJsAttr(docName)}', this.checked)">
        <div>
          <div class="fw-bold">${escapeHtml(docName)}</div>
          <div class="small text-muted">${checked ? "Marked as ready ✓" : "Tick if you have a clear photo or PDF"}</div>
        </div>
      </label>
    `;
  }).join("");

  updateDocProgressSummary(scheme, savedDocMap);
}

function toggleDocCheck(schemeId, docName, isChecked) {
  const state = getUserDocState(schemeId);
  state[docName] = isChecked;
  saveUserDocState(schemeId, state);
  renderDocumentsView();
}

function updateDocProgressSummary(scheme, docMap) {
  const total = scheme.requiredDocs.length;
  const missing = scheme.requiredDocs.filter((d) => !docMap[d]);
  const readyCount = total - missing.length;
  const pct = Math.round((readyCount / total) * 100);

  document.getElementById("docProgressText").textContent = `${readyCount} / ${total} ready`;
  const bar = document.getElementById("docProgressBar");
  bar.style.width = pct + "%";
  bar.setAttribute("aria-valuenow", String(pct));

  const missingBox = document.getElementById("missingDocsBox");
  if (missing.length > 0) {
    missingBox.innerHTML = `
      <div class="fw-bold mb-1">📌 Still missing (${missing.length}):</div>
      <ul class="small mb-1 ps-3">${missing.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>
      <div class="small">Tip: Gather these before final submission so your form is not rejected.</div>
    `;
    missingBox.classList.remove("d-none");
  } else {
    missingBox.classList.add("d-none");
  }
}

function proceedToApply() {
  const scheme = SCHEMES.find((s) => s.id === selectedSchemeId);
  const docMap = getUserDocState(scheme.id);
  const missing = scheme.requiredDocs.filter((d) => !docMap[d]);

  navigateTo("apply");
  if (missing.length > 0) {
    showGlobalAlert("warning", `Note: You still had ${missing.length} unchecked document(s). You can attach them below or use sample docs for demo.`);
  }
}

/* ==========================================================================
   SECTION 10: APPLICATION SUBMISSION & VISUAL STATUS TRACKER
   ========================================================================== */
let stagedUploads = {};

function renderApplyView() {
  const profile = getUserProfile();
  const scheme = SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];
  selectedSchemeId = scheme.id;

  // Auto-attach profile student photo if saved
  if (profile && profile.photoDataUrl && !stagedUploads["Student Passport Photo"]) {
    stagedUploads["Student Passport Photo"] = "profile_passport_photo.jpg (From Profile ✓)";
  }

  document.getElementById("applySummaryBox").innerHTML = `
    <div class="d-flex align-items-center gap-3">
      ${profile.photoDataUrl ? `<div class="dash-avatar flex-shrink-0" style="border-color: var(--green-deep);"><img src="${profile.photoDataUrl}" alt="Student photo"></div>` : ""}
      <div>
        <div class="fw-bold mb-1" style="color: var(--green-deep);">🎓 ${escapeHtml(scheme.name)}</div>
        <div class="small">
          <strong>Applicant:</strong> ${escapeHtml(profile.name)} (${escapeHtml(profile.category)})<br>
          <strong>Income:</strong> ${formatRupees(profile.income)} | <strong>Marks:</strong> ${escapeHtml(String(profile.marks))}% | <strong>Course:</strong> ${escapeHtml(profile.courseLevel)}<br>
          <strong>Bank:</strong> ${profile.bankName ? escapeHtml(profile.bankName) + " (A/C ending " + escapeHtml((profile.bankAcc || "XXXX").slice(-4)) + ")" : "Not added yet (can update before payment)"}
        </div>
      </div>
    </div>
  `;

  const uploadList = document.getElementById("applyUploadList");
  uploadList.innerHTML = scheme.requiredDocs.map((docName, idx) => {
    const uploaded = stagedUploads[docName];
    return `
      <div class="border rounded-3 p-2 mb-2 bg-white">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <div class="fw-semibold small">${idx + 1}. ${escapeHtml(docName)}</div>
            <div class="small ${uploaded ? "text-success fw-semibold" : "text-muted"}" id="uploadStatus_${idx}">
              ${uploaded ? "✅ Attached: " + escapeHtml(uploaded) : "Not attached yet"}
            </div>
          </div>
          <div class="d-flex gap-2 align-items-center">
            <label class="btn btn-sm btn-tribal-outline mb-0" style="cursor: pointer;">
              📎 Choose File
              <input type="file" class="d-none" accept=".pdf,.jpg,.jpeg,.png" onchange="handleSimulatedFilePick('${escapeJsAttr(docName)}', this)">
            </label>
            <button type="button" class="btn btn-sm btn-light border" onclick="attachSampleDoc('${escapeJsAttr(docName)}')">
              Use Sample
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("applyConfirmCheck").checked = false;
  document.getElementById("applyErrorBox").classList.add("d-none");
}

function handleSimulatedFilePick(docName, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showGlobalAlert("warning", `${file.name} is bigger than 2 MB. Please upload a smaller clear file (or tap Use Sample).`);
    return;
  }
  stagedUploads[docName] = file.name + " (Clear ✓)";
  renderApplyView();
}

function attachSampleDoc(docName) {
  stagedUploads[docName] = docName.toLowerCase().replace(/[^a-z0-9]+/g, "_") + "_verified.pdf";
  renderApplyView();
}

function submitApplication() {
  const scheme = SCHEMES.find((s) => s.id === selectedSchemeId);
  const profile = getUserProfile();
  const confirmed = document.getElementById("applyConfirmCheck").checked;
  const errBox = document.getElementById("applyErrorBox");

  const missingUploads = scheme.requiredDocs.filter((d) => !stagedUploads[d]);
  if (missingUploads.length > 0) {
    errBox.textContent = `Please attach all documents first (${missingUploads.length} remaining). You can tap "Use Sample" to test quickly.`;
    errBox.classList.remove("d-none");
    return;
  }

  if (!confirmed) {
    errBox.textContent = "Please tick the confirmation box before submitting.";
    errBox.classList.remove("d-none");
    return;
  }

  errBox.classList.add("d-none");

  const apps = getUserApplications();
  const newApp = {
    id: "TRB-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000),
    schemeId: scheme.id,
    schemeName: scheme.name,
    benefit: scheme.benefit,
    applicantName: profile.name,
    bankHint: profile.bankAcc ? "A/C ending " + profile.bankAcc.slice(-4) : "Aadhaar-linked Bank A/C",
    submittedDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    status: "Submitted", // Submitted | Under Review | Approved | Rejected | Payment Sent
    rejectionReason: "",
    notifyEnabled: true
  };

  apps.unshift(newApp);
  saveUserApplications(apps);
  stagedUploads = {};

  navigateTo("tracker");
  showGlobalAlert("success", `🎉 Application #${newApp.id} submitted! You can track every step below.`);
}

function getStatusVisual(status) {
  switch (status) {
    case "Approved":
    case "Payment Sent":
      return { pillClass: "status-green", icon: "✅" };
    case "Under Review":
      return { pillClass: "status-orange", icon: "⏳" };
    case "Rejected":
      return { pillClass: "status-red", icon: "❌" };
    default:
      return { pillClass: "status-grey", icon: "📩" };
  }
}

function renderTrackerView() {
  const apps = getUserApplications();
  const container = document.getElementById("trackerContentContainer");
  const notifyToggle = document.getElementById("notifyToggle");

  if (apps.length === 0) {
    notifyToggle.checked = false;
    container.innerHTML = `
      <div class="text-center p-4 border rounded-3 bg-light">
        <div class="fs-1 mb-2">📭</div>
        <h2 class="h5 fw-bold mb-1">No applications submitted yet</h2>
        <p class="small text-muted mb-3">Once you apply for an eligible scheme, you can track it here from submission to payment.</p>
        <button type="button" class="btn btn-tribal-primary" onclick="navigateTo('eligibility')">
          Find Eligible Scholarships →
        </button>
      </div>
    `;
    return;
  }

  notifyToggle.checked = !!apps[0].notifyEnabled;

  container.innerHTML = apps.map((app) => {
    const sVis = getStatusVisual(app.status);
    const step1 = "done";
    let step2 = "";
    let step3 = "";
    let step4 = "";

    if (app.status === "Under Review") {
      step2 = "active-orange";
    } else if (app.status === "Approved") {
      step2 = "done";
      step3 = "done";
    } else if (app.status === "Payment Sent") {
      step2 = "done";
      step3 = "done";
      step4 = "done";
    } else if (app.status === "Rejected") {
      step2 = "done";
      step3 = "rejected";
    }

    return `
      <div class="border rounded-4 p-3 mb-3 bg-white shadow-sm">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3 pb-2 border-bottom">
          <div>
            <div class="small text-muted fw-semibold">Application ID: #${escapeHtml(app.id)} • ${escapeHtml(app.submittedDate)}</div>
            <h2 class="h5 fw-bold mb-0" style="color: var(--green-deep);">${escapeHtml(app.schemeName)}</h2>
          </div>
          <span class="status-pill ${sVis.pillClass}">${sVis.icon} ${escapeHtml(app.status)}</span>
        </div>

        <!-- 4-Step Visual Progress Tracker -->
        <div class="mb-3">
          <div class="tracker-step ${step1}">
            <div class="tracker-dot">1</div>
            <div>
              <div class="fw-bold">Submitted</div>
              <div class="small text-muted">Form and documents received safely.</div>
            </div>
          </div>

          <div class="tracker-step ${step2}">
            <div class="tracker-dot">2</div>
            <div>
              <div class="fw-bold">Under Review</div>
              <div class="small text-muted">Nodal officer checks your ST, income &amp; marks certificates.</div>
            </div>
          </div>

          <div class="tracker-step ${step3}">
            <div class="tracker-dot">${app.status === "Rejected" ? "!" : "3"}</div>
            <div>
              <div class="fw-bold">${app.status === "Rejected" ? "Rejected (Action Needed)" : "Approved"}</div>
              <div class="small text-muted">
                ${app.status === "Rejected"
                  ? `<div class="p-2 mt-1 rounded-2 text-danger fw-semibold" style="background: var(--red-soft); border: 1px solid #F5C2C7;">
                       <strong>Exact Reason:</strong> ${escapeHtml(app.rejectionReason)}
                     </div>`
                  : "Verified and cleared for scholarship payment."}
              </div>
            </div>
          </div>

          <div class="tracker-step ${step4}">
            <div class="tracker-dot">₹</div>
            <div>
              <div class="fw-bold">Payment</div>
              <div class="small text-muted">
                ${app.status === "Payment Sent"
                  ? `<span class="text-success fw-bold">Scholarship sent to ${escapeHtml(app.bankHint)} via PFMS ✓</span>`
                  : `Money will be sent directly to ${escapeHtml(app.bankHint)}.`}
              </div>
            </div>
          </div>
        </div>

        ${app.status === "Rejected" ? `
          <button type="button" class="btn btn-tribal-accent w-100 mb-3" onclick="fixAndReapply('${app.schemeId}')">
            🔧 Fix Documents &amp; Re-apply
          </button>
        ` : ""}

        <!-- Judge / Student Demo Controls for Status Simulation -->
        <div class="p-2 rounded-3 bg-light border">
          <div class="small fw-bold text-muted mb-2">🧪 Demo Simulation (Test status updates &amp; alerts):</div>
          <div class="d-flex flex-wrap gap-2">
            <button type="button" class="btn btn-sm btn-outline-warning text-dark fw-semibold" onclick="updateAppStatus('${app.id}', 'Under Review')">
              ⏳ Under Review
            </button>
            <button type="button" class="btn btn-sm btn-outline-success fw-semibold" onclick="updateAppStatus('${app.id}', 'Payment Sent')">
              ✅ Approve &amp; Pay
            </button>
            <button type="button" class="btn btn-sm btn-outline-danger fw-semibold" onclick="updateAppStatus('${app.id}', 'Rejected')">
              ❌ Test Rejected + Reason
            </button>
            <button type="button" class="btn btn-sm btn-outline-secondary" onclick="updateAppStatus('${app.id}', 'Submitted')">
              ↺ Reset
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function updateAppStatus(appId, newStatus) {
  const apps = getUserApplications();
  const target = apps.find((a) => a.id === appId);
  if (!target) return;

  target.status = newStatus;
  target.rejectionReason = newStatus === "Rejected"
    ? "Your Income Certificate is older than 6 months (issued before April). Please upload a recent certificate from your Tehsildar/CSC and re-apply."
    : "";

  saveUserApplications(apps);
  renderTrackerView();

  if (target.notifyEnabled) {
    const alertType = newStatus === "Rejected" ? "danger" : (newStatus === "Under Review" ? "warning" : "success");
    showGlobalAlert(alertType, `🔔 Notification: Application #${target.id} status changed to "${newStatus}".`);
  }
}

function toggleNotifyPreference(isEnabled) {
  const apps = getUserApplications();
  apps.forEach((a) => { a.notifyEnabled = isEnabled; });
  saveUserApplications(apps);
  showGlobalAlert("info", isEnabled ? "🔔 Status notifications turned ON." : "Status notifications turned OFF.");
}

function fixAndReapply(schemeId) {
  selectedSchemeId = schemeId;
  navigateTo("documents");
}

/* ==========================================================================
   SECTION 11: HELP SECTION (FLOATING HELP ASSISTANT)
   ========================================================================== */
function renderHelpQuestions() {
  const lang = getCurrentLang();
  const box = document.getElementById("helpQuickQuestions");
  box.innerHTML = FAQ_DATA.map((item) => `
    <button type="button" class="btn btn-sm btn-tribal-outline" onclick="showHelpAnswer('${item.id}')">
      ${escapeHtml(item.q[lang] || item.q.en)}
    </button>
  `).join("");
}

function showHelpAnswer(faqId) {
  const lang = getCurrentLang();
  const item = FAQ_DATA.find((f) => f.id === faqId);
  if (!item) return;
  document.getElementById("helpAnswerTitle").textContent = item.q[lang] || item.q.en;
  document.getElementById("helpAnswerBody").textContent = item.a[lang] || item.a.en;
}

function handleHelpSearch(e) {
  e.preventDefault();
  const q = document.getElementById("helpSearchInput").value.trim().toLowerCase();
  if (!q) return;

  if (q.includes("doc") || q.includes("paper") || q.includes("cert") || q.includes("कागज़")) {
    showHelpAnswer("docs");
  } else if (q.includes("reject") || q.includes("fail") || q.includes("reason") || q.includes("रद्द")) {
    showHelpAnswer("rejected");
  } else if (q.includes("bank") || q.includes("money") || q.includes("pay") || q.includes("बैंक")) {
    showHelpAnswer("bank");
  } else if (q.includes("safe") || q.includes("offline") || q.includes("internet") || q.includes("data")) {
    showHelpAnswer("offline");
  } else {
    document.getElementById("helpAnswerTitle").textContent = "Here is what you can do:";
    document.getElementById("helpAnswerBody").textContent = "1) Fill 'My Profile' once. 2) Open 'Check Eligibility' to see exact pass/fail reasons. 3) Use 'Document Readiness Checker' before applying.";
  }
}

/* ==========================================================================
   SECTION 12: UTILITIES & INITIALIZATION
   ========================================================================== */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeJsAttr(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function initApp() {
  // Wire income slider <-> number sync
  const slider = document.getElementById("profIncomeSlider");
  const num = document.getElementById("profIncome");
  slider.addEventListener("input", () => {
    syncIncomeInputs(slider.value);
    document.getElementById("err-profIncome").classList.add("d-none");
  });
  num.addEventListener("input", () => {
    syncIncomeInputs(num.value);
    const val = num.value.trim();
    if (val !== "" && Number(val) < 0) {
      showFieldError("err-profIncome", "Income cannot be negative. Enter 0 or more.");
    } else {
      document.getElementById("err-profIncome").classList.add("d-none");
    }
  });

  // Instant validation feedback on marks & mobile
  const marksInput = document.getElementById("profMarks");
  marksInput.addEventListener("input", () => {
    const val = marksInput.value.trim();
    if (val !== "" && (Number(val) < 0 || Number(val) > 100)) {
      showFieldError("err-profMarks", "Marks must be between 0% and 100%.");
    } else {
      document.getElementById("err-profMarks").classList.add("d-none");
    }
  });

  const mobileInput = document.getElementById("profMobile");
  mobileInput.addEventListener("input", () => {
    const val = mobileInput.value.trim();
    if (val.length === 10 && /^[6-9]\d{9}$/.test(val)) {
      document.getElementById("err-profMobile").classList.add("d-none");
    }
  });

  // Apply saved language
  const savedLang = getCurrentLang();
  setLanguage(savedLang);

  // Initialize dynamic scheme counts
  const activeSchemesBadge = document.getElementById("dashActiveSchemesBadge");
  if (activeSchemesBadge) activeSchemesBadge.textContent = `${SCHEMES.length} Active Schemes`;
  const allLevelsCount = document.getElementById("allLevelsCount");
  if (allLevelsCount) allLevelsCount.textContent = String(SCHEMES.length);

  // Strict Auth Entry Guard: Always start at Login unless valid session exists
  const session = getSession();
  if (!session) {
    showLoginScreen();
  } else {
    enterAuthenticatedShell();
    navigateTo("dashboard");
  }
}

document.addEventListener("DOMContentLoaded", initApp);
