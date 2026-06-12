-- Insert categories
INSERT INTO categories (name, slug, description, icon, sort_order) VALUES
('Tax & KRA Services', 'tax-kra-services', 'Kenya Revenue Authority tax services and compliance', 'file-text', 1),
('eCitizen & NTSA Services', 'ecitizen-ntsa-services', 'Government eCitizen portal and NTSA transport services', 'shield', 2),
('Business, Legal & Compliance', 'business-legal-compliance', 'Company registration, legal documentation and compliance services', 'building', 3),
('Software & Web Development', 'software-web-development', 'Custom software, websites, and digital solutions', 'code', 4),
('Academic & Project Services', 'academic-project-services', 'Document preparation, editing and academic support', 'graduation-cap', 5),
('Land, Housing & Immigration', 'land-housing-immigration', 'Property services, visa and immigration assistance', 'map', 6),
('Education & Financial Portals', 'education-financial-portals', 'HELB, TSC, NSSF and educational funding services', 'landmark', 7),
('Utility & Everyday Services', 'utility-everyday-services', 'Essential utility connections and everyday services', 'zap', 8);

-- Tax & KRA Services
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA PIN Registration (Individual)', 'kra-pin-registration-individual', 'Get your personal KRA PIN for tax identification and government services.', 200, ARRAY['National ID Number', 'Valid Email Address'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA PIN Registration (Company)', 'kra-pin-registration-company', 'Register your company for KRA tax identification and business compliance.', 500, ARRAY['Certificate of Incorporation', 'Director IDs'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA Nil Returns Filing', 'kra-nil-returns-filing', 'File your annual nil returns if you have no taxable income.', 100, ARRAY['KRA PIN', 'iTax Password'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Employment Returns Filing (P9 Form)', 'employment-returns-filing', 'File your employment income tax returns with P9 form from employer.', 200, ARRAY['KRA PIN', 'iTax Password', 'Employer P9 Form'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Business Income Returns Filing', 'business-income-returns-filing', 'File your business income tax returns with financial summaries.', 500, ARRAY['KRA PIN', 'iTax Password', 'Business Ledger Summaries'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA PIN Recovery', 'kra-pin-recovery', 'Recover your lost or forgotten KRA PIN details.', 200, ARRAY['National ID Number', 'Full Legal Name Registrations'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA PIN Amendment (Email/Phone Change)', 'kra-pin-amendment', 'Update your KRA PIN contact details including email and phone number.', 200, ARRAY['KRA PIN', 'iTax Password', 'New Active Email'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Tax Compliance Certificate (TCC) Application', 'tax-compliance-certificate', 'Apply for Tax Compliance Certificate for tenders and contracts.', 200, ARRAY['KRA PIN', 'iTax Password', 'Up-to-date Tax Ledger'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA Turnover Tax (TOT) Filing', 'kra-turnover-tax-filing', 'File your monthly turnover tax for small businesses.', 200, ARRAY['Gross Monthly Sales Records', 'KRA PIN'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA Withholding Tax (WHT) Filing', 'kra-withholding-tax-filing', 'File withholding tax returns for deducted payments.', 200, ARRAY['Payment Records', 'Payee KRA PIN Data'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA Penalty Waiver Application', 'kra-penalty-waiver-application', 'Apply for waiver of KRA penalties and interest.', 200, ARRAY['Intended Ground Justification Letter', 'KRA PIN Details'] FROM categories WHERE slug = 'tax-kra-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA Ledger Reconciliation', 'kra-ledger-reconciliation', 'Reconcile your KRA tax ledger and payment records.', 200, ARRAY['Historical Tax Payment Slips', 'KRA PIN Statements'] FROM categories WHERE slug = 'tax-kra-services';

-- eCitizen & NTSA Services
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Business Registration Service (BRS) Portal Setup', 'brs-portal-setup', 'Set up your BRS portal account for business registrations.', 300, ARRAY['National ID Number', 'Personal eCitizen Access Details'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Provisional Driving License (PDL) Application', 'pdl-application', 'Apply for your provisional driving license to start learning.', 200, ARRAY['Active eCitizen Login', 'Eye Test Report Credentials'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Smart DL Booking and Renewal', 'smart-dl-booking-renewal', 'Book or renew your smart driving license.', 200, ARRAY['eCitizen Credentials', 'Old Driving License Data'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'NTSA Logbook Transfer', 'ntsa-logbook-transfer', 'Transfer vehicle ownership via NTSA TIMS portal.', 200, ARRAY['TIMS/eCitizen Login', 'Vehicle Registration Details', 'Buyer ID'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Certificate of Good Conduct Application', 'certificate-good-conduct', 'Apply for police certificate of good conduct.', 200, ARRAY['eCitizen Account Access', 'DCI Fingerprint Booking Center Selection'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Passport Application and Renewal', 'passport-application-renewal', 'Apply for new Kenyan passport or renew existing one.', 200, ARRAY['Birth Certificate Copy', 'National ID Card', 'Recommended Recommender Details'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Marriage Certificate Application', 'marriage-certificate-application', 'Apply for official marriage certificate registration.', 200, ARRAY['National IDs of Both Partners', 'Passport Photos', 'Witness Details'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Birth Certificate Application / Replacement', 'birth-certificate-application', 'Apply for new birth certificate or replace lost one.', 200, ARRAY['Clinic Card / Notification Form', 'Parents ID Numbers'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Death Certificate Application', 'death-certificate-application', 'Apply for official death certificate registration.', 200, ARRAY['Disposal Permit Data', 'Deceased National ID Card'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'NTSA TIMS Account Creation / Recovery', 'ntsa-tims-account-creation', 'Create or recover your NTSA TIMS transport account.', 200, ARRAY['ID Number', 'Mother''s Full Maiden Name', 'Active Phone SIM'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Reflective Number Plate Application', 'reflective-number-plate-application', 'Apply for reflective vehicle number plates.', 200, ARRAY['Logbook Copy', 'Current Plate Pictures', 'eCitizen Access'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Vehicle Inspection Booking', 'vehicle-inspection-booking', 'Book vehicle inspection at preferred inspection center.', 200, ARRAY['Car Registration Plate Details', 'Preferred Inspection Center Station'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Civil Servant SHA/SHIF Registration', 'civil-servant-sha-shif-registration', 'Register civil servants for SHA/SHIF health coverage.', 200, ARRAY['Employment Personal File Number', 'NHIF/SHA Member Data'] FROM categories WHERE slug = 'ecitizen-ntsa-services';

-- Business Services
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Business Name Registration', 'business-name-registration', 'Register your business name with the registrar.', 300, ARRAY['Three Unique Proposed Business Names', 'Owner ID Copies'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Limited Company Incorporation', 'limited-company-incorporation', 'Incorporate your limited liability company.', 300, ARRAY['Shareholder Structures', 'Physical Address Coordinates', 'Company Objectives'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'CR12 Application', 'cr12-application', 'Apply for company CR12 registration certificate.', 300, ARRAY['Company Registration Number', 'Official eCitizen Portal Logins'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'AGPO Certificate Application (Youth/Women/PWD)', 'agpo-certificate-application', 'Apply for AGPO certificate for government tenders.', 300, ARRAY['Business Registration Docs', 'KRA PIN', 'National ID Card copies'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Partnership Registration', 'partnership-registration', 'Register your business partnership legally.', 300, ARRAY['Partnership Deed', 'Partner ID Cards', 'KRA PIN Records'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'NEMA Licensing Application', 'nema-licensing-application', 'Apply for NEMA environmental license.', 300, ARRAY['Project Environmental Impact Report', 'Construction Site Layout Plans'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'County Single Business Permit Application', 'county-business-permit-application', 'Apply for county single business permit.', 300, ARRAY['Physical Shop Dimensions', 'Business Line Sector description'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Company Beneficial Ownership Registry Filing', 'beneficial-ownership-registry-filing', 'File beneficial ownership details with registrar.', 500, ARRAY['Identification of Individuals owning >10% Shares'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KRA Cessation / PIN De-registration', 'kra-cessation-pin-deregistration', 'Register business cessation with KRA.', 500, ARRAY['Official Business Audited Books', 'Closure Resolution Statements'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Data Protection Officer (ODPC) Registration', 'data-protection-officer-registration', 'Register as data protection officer with ODPC.', 300, ARRAY['System Architecture Overview', 'Data Security Strategy Documentation'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Copyright & Trademark Registration (KIPI)', 'copyright-trademark-registration', 'Register copyright and trademarks with KIPI.', 300, ARRAY['Clear Artwork Logos', 'Trademark Description Data'] FROM categories WHERE slug = 'business-legal-compliance';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Fire Safety Clearance Certificate Application', 'fire-safety-certificate-application', 'Apply for fire safety clearance certificate.', 300, ARRAY['Floor Plans', 'Inspection Date Selections'] FROM categories WHERE slug = 'business-legal-compliance';

-- Software & Web Development
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Custom Website Design and Development', 'custom-website-design-development', 'Get a professionally designed custom website for your business.', 10000, ARRAY['Business Brand Identity Overview', 'Chosen Design Inspirations'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'E-commerce Website Setup', 'ecommerce-website-setup', 'Launch your online store with full e-commerce functionality.', 10000, ARRAY['Product Inventory Matrix Lists', 'Intended Category Splits'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Custom Mobile Application Creation', 'custom-mobile-application', 'Build your custom mobile app for iOS and Android.', 5000, ARRAY['UI/UX Wireframe Concepts', 'Core Platform Feature Requirements'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Whiz POS (Point of Sale) System Creation', 'whiz-pos-system', 'Get a custom POS system for your business operations.', 20000, ARRAY['Merchant Hardware Models', 'Stock Inventory Lists Data'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'M-Pesa API Integration in Websites', 'mpesa-api-integration', 'Integrate M-Pesa payments into your website.', 5000, ARRAY['Safaricom Developer Portal Logins', 'Active Paybill/Till Shortcodes'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'WordPress Plugin and Theme Setup', 'wordpress-plugin-theme-setup', 'Set up WordPress plugins and themes.', 5000, ARRAY['Active Domain', 'Hosting Dashboard Logins', 'Premium Theme Zip files'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Search Engine Optimization (SEO) Package', 'seo-package', 'Boost your website visibility with SEO optimization.', 6000, ARRAY['Competitor Brand Anchors', 'Targeted Geographic Keyword Lists'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Website Security and Vulnerability Checking', 'website-security-checking', 'Comprehensive security audit for your website.', 2000, ARRAY['Live App URL Address', 'SFTP/SSH Hosting Administration Details'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Domain Registration and Web Hosting Setup', 'domain-registration-hosting', 'Register domain and set up web hosting.', 2000, ARRAY['Desired URL Extension names', 'Hosting Plan Selections'] FROM categories WHERE slug = 'software-web-development';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'SSL Certificate Installation & Security Configuration', 'ssl-certificate-installation', 'Install SSL certificate for secure website.', 2000, ARRAY['Hosting Server Control Panel Access Keys'] FROM categories WHERE slug = 'software-web-development';

-- Academic & Project Services
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Official Document Plagiarism and Integrity Checking', 'plagiarism-integrity-checking', 'Check documents for plagiarism and integrity.', 200, ARRAY['Soft-copy Word/PDF Manuscript Files'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Project Report Proofreading and Formatting', 'project-report-proofreading', 'Professional proofreading and formatting services.', 200, ARRAY['Strict Editorial Institutional Styling Guidelines (APA/MLA)'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Academic Research Project Editing', 'academic-research-editing', 'Professional editing for academic research projects.', 200, ARRAY['Full Document Drafts', 'Research Supervisor Edit Logs'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Technical Manual Archiving and Documentation', 'technical-manual-archiving', 'Archive and document technical manuals.', 200, ARRAY['Unstructured Operational Workflow Text Summaries'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'CV, Resume, and Cover Letter Writing', 'cv-resume-cover-letter-writing', 'Professional CV and resume writing services.', 200, ARRAY['Historical Employment History Details', 'Academic Certifications'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Affidavit and Legal Document Typing', 'affidavit-legal-document-typing', 'Type affidavits and legal documents professionally.', 200, ARRAY['Clear Draft Instructions', 'Identity Particulars'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Data Entry and Spreadsheet Formatting', 'data-entry-spreadsheet-formatting', 'Professional data entry and formatting services.', 200, ARRAY['Raw Data Sheets', 'Intended Output Summary Layout parameters'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'PowerPoint Presentation Slide Creation', 'powerpoint-presentation-creation', 'Create professional PowerPoint presentations.', 200, ARRAY['Core Text Content Drafts', 'Corporate Presentation Rules'] FROM categories WHERE slug = 'academic-project-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Transcription of Audio/Video Files', 'audio-video-transcription', 'Transcribe audio and video files to text.', 200, ARRAY['Media Link URLs', 'Format Output Structure files'] FROM categories WHERE slug = 'academic-project-services';

-- Land & Immigration
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Ardhisasa Land Search', 'ardhisasa-land-search', 'Search land records on Ardhisasa platform.', 200, ARRAY['Land Parcel Registration Number', 'Verified Individual Ardhisasa Account Profile'] FROM categories WHERE slug = 'land-housing-immigration';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Land Rates and Rent Payment Processing', 'land-rates-rent-payment', 'Process land rates and rent payments.', 200, ARRAY['Block Title ID Numbers', 'Outstanding County Bill Statements'] FROM categories WHERE slug = 'land-housing-immigration';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'e-Visa Application for Visitors', 'e-visa-application', 'Apply for Kenyan e-visa for visitors.', 200, ARRAY['Traveler Passport Data', 'Passport Photos', 'Hotel Booking Records'] FROM categories WHERE slug = 'land-housing-immigration';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Foreign National Registration (Alien Card)', 'foreign-national-registration', 'Register foreign nationals for alien card.', 200, ARRAY['Work Permit Slip Copies', 'Passport ID Information'] FROM categories WHERE slug = 'land-housing-immigration';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Work Permit Application', 'work-permit-application', 'Apply for work permit for foreign workers.', 200, ARRAY['Employer Sponsoring Contract Letter', 'Academic Credentials', 'Police Clearances'] FROM categories WHERE slug = 'land-housing-immigration';

-- Education & Financial
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'HELB First Time Loan Application', 'helb-first-time-application', 'Apply for first time HELB student loan.', 500, ARRAY['Applicant ID', 'Parents ID details', 'Guarantor Forms', 'eCitizen logs'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KUCCPS University Course Revision', 'kuccps-course-revision', 'Revise university course choices on KUCCPS.', 500, ARRAY['KCSE Index Number', 'Portal Registration Pins', 'Selected Course Interests'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KNEC Exam Application / Queries', 'knec-exam-application', 'Apply for KNEC exams or make queries.', 500, ARRAY['Candidate Registration Form Details', 'Academic Assessment Sheets'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'HELB Subsequent Loan Application', 'helb-subsequent-application', 'Apply for subsequent HELB loan.', 200, ARRAY['HELB Student Dashboard Logins', 'Current Institution Progress Reports'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'HELB Compliance and Clearance Certificate', 'helb-compliance-certificate', 'Get HELB compliance and clearance certificate.', 200, ARRAY['National Identity Card Number', 'Personal HELB Loan History Details'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'KNEC Exam Results Retrieval', 'knec-exam-results-retrieval', 'Retrieve KNEC exam results.', 200, ARRAY['Exam Year Series', 'Candidate Registration Index Numbers'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'SHIF / SHA Registration and Claims', 'shif-sha-registration-claims', 'Register for SHIF/SHA and process claims.', 200, ARRAY['Head of Household ID Details', 'Dependent Birth Certificate files'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'NSSF Member Registration and Statements', 'nssf-registration-statements', 'Register for NSSF and get statements.', 200, ARRAY['National ID Document', 'Active Mobile Network Phone Number'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'TSC Number Application', 'tsc-number-application', 'Apply for Teachers Service Commission number.', 200, ARRAY['Graduate Education Transcripts', 'Certificate of Good Conduct records'] FROM categories WHERE slug = 'education-financial-portals';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'TSC Wealth Declaration Filing', 'tsc-wealth-declaration-filing', 'File TSC wealth declaration.', 200, ARRAY['Active TSC Portal Logins', 'Declared Asset Asset Valuations'] FROM categories WHERE slug = 'education-financial-portals';

-- Utility Services
INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Kenya Power Postpaid to Prepaid Meter Migration', 'kplc-meter-migration', 'Migrate from postpaid to prepaid KPLC meter.', 200, ARRAY['Active KPLC Meter Number account', 'Legal Property Ownership Proofs'] FROM categories WHERE slug = 'utility-everyday-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'Nairobi Water New Connection Application', 'nairobi-water-connection', 'Apply for Nairobi Water new connection.', 200, ARRAY['Land Plot Survey Maps', 'Identification Records'] FROM categories WHERE slug = 'utility-everyday-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'E-Citizen Account Recovery & Password Reset', 'ecitizen-account-recovery', 'Recover eCitizen account or reset password.', 200, ARRAY['Registered ID Card Number', 'Historical Primary Phone SIM Numbers'] FROM categories WHERE slug = 'utility-everyday-services';

INSERT INTO services (category_id, name, slug, description, price, requirements) 
SELECT id, 'NHIF/SHIF Card Replacement', 'nhif-shif-card-replacement', 'Replace lost NHIF/SHIF card.', 200, ARRAY['SHA ID Account number', 'Active Personal Identification Card'] FROM categories WHERE slug = 'utility-everyday-services';