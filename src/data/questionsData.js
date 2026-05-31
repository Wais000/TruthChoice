// questionData.js

export const questionData = {
  // Questions from number 1 to 60
  ex1: [
    {
      id: 1,
      text: "The company only data center has undervoltage issues. What is the best way to mitigate this type of event?",
      options: [
        "A. Generator",
        "B. UPS",
        "C. Surge protector",
        "D. Power conditioning equipment",
      ],
      correctAnswer: "B. UPS",
      explanation:
        "A UPS (Uninterruptible Power Supply) provides temporary backup power during undervoltage or power interruptions.",
    },
    {
      id: 2,
      text: "An attacker overwrites a field while the system is updating to be able to access the system before the update is completed. What type of vulnerability is this?",
      options: [
        "A. Race condition",
        "B. Memory injection",
        "C. SQL injection",
        "D. Buffer overflow",
      ],
      correctAnswer: "A. Race condition",
      explanation:
        "A race condition occurs when attackers exploit the timing of processes or operations.",
    },
    {
      id: 3,
      text: "A company is planning to expand its application, which is primarily used by contractors and partners. The team is looking to increase adoption and exposure. What type of risk is the implementation team trying to understand in this scenario?",
      options: ["A. Threshold", "B. Appetite", "C. Avoidance", "D. Register"],
      correctAnswer: "B. Appetite",
      explanation:
        "Risk appetite refers to the amount of risk an organization is willing to accept.",
    },
    {
      id: 4,
      text: "Which of the following cryptographic solutions protects data at rest?",
      options: [
        "A. Digital signatures",
        "B. Full disk encryption",
        "C. Private key",
        "D. Steganography",
      ],
      correctAnswer: "B. Full disk encryption",
      explanation:
        "Full disk encryption protects stored data from unauthorized access.",
    },
    {
      id: 5,
      text: "A security analyst is investigating unusual behavior on a web server and discovers that an attacker was able to manipulate the application’s memory at runtime to execute arbitrary code. Which of the following BEST describes this type of attack?",
      options: [
        "A. Memory injection",
        "B. DLL sideloading",
        "C. Buffer overflow",
        "D. Race condition",
      ],
      correctAnswer: "C. Buffer overflow",
      explanation:
        "A buffer overflow occurs when excess data overwrites adjacent memory locations.",
    },
    {
      id: 6,
      text: "A system administrator instructs the team to deploy a device that protects the host and network from potential attacks and forwards relevant data for further investigation. Which of the following devices meets this requirement?",
      options: ["A. SIEM", "B. IPS", "C. IDS", "D. DLP"],
      correctAnswer: "C. IDS",
      explanation:
        "An IDS monitors traffic and alerts administrators about suspicious activities.",
    },
    {
      id: 7,
      text: "Which encryption method is most appropriate for protecting data in transit?",
      options: [
        "A. Symmetric encryption",
        "B. Asymmetric encryption",
        "C. Hashing",
        "D. Digital signatures",
      ],
      correctAnswer: "B. Asymmetric encryption",
      explanation:
        "Asymmetric encryption is commonly used to secure communications in transit.",
    },
    {
      id: 8,
      text: "A security team needs to implement a solution that will prevent unauthorized devices from connecting to the network. Which of the following is the BEST solution?",
      options: ["A. MAC filtering", "B. NAC", "C. ACLs", "D. Port security"],
      correctAnswer: "B. NAC",
      explanation:
        "Network Access Control (NAC) verifies devices before allowing network access.",
    },
    {
      id: 9,
      text: "Which of the following is the MOST effective way to protect against SQL injection attacks?",
      options: [
        "A. Input validation",
        "B. Encryption",
        "C. Access control",
        "D. Parameterized queries",
      ],
      correctAnswer: "D. Parameterized queries",
      explanation:
        "Parameterized queries prevent attackers from injecting malicious SQL commands.",
    },
    {
      id: 10,
      text: "Which of the following is the MOST effective way to protect sensitive data in the cloud?",
      options: [
        "A. Access controls",
        "B. Data encryption",
        "C. Regular backups",
        "D. Audit logging",
      ],
      correctAnswer: "B. Data encryption",
      explanation:
        "Encryption protects sensitive cloud data from unauthorized access.",
    },
    {
      id: 11,
      text: "Which network security device operates at Layer 7 of the OSI model?",
      options: ["A. Router", "B. WAF", "C. IDS", "D. Switch"],
      correctAnswer: "B. WAF",
      explanation:
        "A Web Application Firewall operates at the application layer.",
    },
    {
      id: 12,
      text: "Which of the following is the BEST way to protect against zero-day vulnerabilities?",
      options: [
        "A. Antivirus software",
        "B. Patch management",
        "C. Defense in depth",
        "D. Firewall rules",
      ],
      correctAnswer: "C. Defense in depth",
      explanation:
        "Defense in depth uses multiple layers of security controls.",
    },
    {
      id: 13,
      text: "A security analyst needs to monitor network traffic for suspicious patterns. Which tool should they use?",
      options: [
        "A. Port scanner",
        "B. Protocol analyzer",
        "C. Vulnerability scanner",
        "D. Password cracker",
      ],
      correctAnswer: "B. Protocol analyzer",
      explanation:
        "A protocol analyzer inspects network traffic for suspicious activity.",
    },
    {
      id: 14,
      text: "A company needs to ensure data integrity during transmission. Which protocol should they use?",
      options: ["A. FTP", "B. SFTP", "C. TFTP", "D. HTTP"],
      correctAnswer: "B. SFTP",
      explanation:
        "SFTP securely transfers files while protecting integrity and confidentiality.",
    },
    {
      id: 15,
      text: "Which of the following is the MOST effective control against tailgating?",
      options: [
        "A. Security cameras",
        "B. Mantrap",
        "C. Security guards",
        "D. Badge readers",
      ],
      correctAnswer: "B. Mantrap",
      explanation:
        "Mantraps prevent unauthorized individuals from following authorized users.",
    },
    {
      id: 16,
      text: "Which of the following is the MOST important factor in disaster recovery planning?",
      options: [
        "A. Cost",
        "B. RTO/RPO requirements",
        "C. Geographic location",
        "D. Staff availability",
      ],
      correctAnswer: "B. RTO/RPO requirements",
      explanation: "RTO and RPO define acceptable downtime and data loss.",
    },
    {
      id: 17,
      text: "What is the BEST defense against DNS cache poisoning?",
      options: [
        "A. DNSSEC",
        "B. DNS filtering",
        "C. DNS logging",
        "D. DNS blacklisting",
      ],
      correctAnswer: "A. DNSSEC",
      explanation: "DNSSEC validates DNS responses using digital signatures.",
    },
    {
      id: 18,
      text: "What is the BEST way to secure wireless IoT devices?",
      options: [
        "A. Change default passwords",
        "B. Regular updates",
        "C. Network segmentation",
        "D. Disable unused features",
      ],
      correctAnswer: "C. Network segmentation",
      explanation: "Segmentation isolates IoT devices from critical systems.",
    },
    {
      id: 19,
      text: "What is the BEST way to protect against session hijacking?",
      options: [
        "A. SSL/TLS",
        "B. IP filtering",
        "C. Session timeout",
        "D. Cookie encryption",
      ],
      correctAnswer: "A. SSL/TLS",
      explanation: "SSL/TLS encrypts session traffic to prevent interception.",
    },
    {
      id: 20,
      text: "What is the BEST way to secure container deployments?",
      options: [
        "A. Image scanning",
        "B. Network policies",
        "C. Access controls",
        "D. Runtime protection",
      ],
      correctAnswer: "D. Runtime protection",
      explanation: "Runtime protection monitors containers during execution.",
    },
    {
      id: 21,
      text: "What is the BEST method for securing API endpoints?",
      options: [
        "A. Rate limiting",
        "B. OAuth",
        "C. Input validation",
        "D. SSL/TLS",
      ],
      correctAnswer: "B. OAuth",
      explanation: "OAuth provides secure authorization for API access.",
    },
    {
      id: 22,
      text: "Which of the following is the MOST effective control against DDoS attacks?",
      options: ["A. Firewall", "B. IPS", "C. CDN", "D. Load balancer"],
      correctAnswer: "C. CDN",
      explanation:
        "CDNs absorb and distribute malicious traffic during DDoS attacks.",
    },
    {
      id: 23,
      text: "Which of the following is the MOST effective way to secure remote access?",
      options: ["A. VPN", "B. MFA", "C. Zero Trust", "D. Firewall"],
      correctAnswer: "C. Zero Trust",
      explanation: "Zero Trust continuously verifies users and devices.",
    },
    {
      id: 24,
      text: "What is the BEST way to protect against privilege escalation attacks?",
      options: [
        "A. Access controls",
        "B. Monitoring",
        "C. Patch management",
        "D. Least privilege",
      ],
      correctAnswer: "D. Least privilege",
      explanation: "Least privilege minimizes unnecessary permissions.",
    },
    {
      id: 25,
      text: "Which of the following is the MOST effective way to secure mobile applications?",
      options: [
        "A. Code signing",
        "B. App wrapping",
        "C. Encryption",
        "D. Authentication",
      ],
      correctAnswer: "B. App wrapping",
      explanation:
        "App wrapping applies security controls to mobile applications.",
    },
    {
      id: 26,
      text: "What is the BEST way to protect against cross-site scripting (XSS) attacks?",
      options: [
        "A. Input validation",
        "B. Output encoding",
        "C. Content Security Policy",
        "D. HTTPS",
      ],
      correctAnswer: "B. Output encoding",
      explanation:
        "Output encoding prevents browsers from executing malicious scripts.",
    },
    {
      id: 27,
      text: "Which of the following is the MOST effective way to secure DevOps pipelines?",
      options: [
        "A. Code scanning",
        "B. Access controls",
        "C. Automation",
        "D. Monitoring",
      ],
      correctAnswer: "C. Automation",
      explanation:
        "Automation reduces human error and enforces security consistency.",
    },
    {
      id: 28,
      text: "What is the BEST way to protect against supply chain attacks?",
      options: [
        "A. Vendor assessment",
        "B. Code signing",
        "C. Access controls",
        "D. Monitoring",
      ],
      correctAnswer: "A. Vendor assessment",
      explanation:
        "Vendor assessments help identify and reduce supply chain risks.",
    },
    {
      id: 29,
      text: "A security manager created new documentation to use in response to various types of security incidents. Which of the following is the next step the manager should take?",
      options: [
        "A. Set the maximum data retention policy.",
        "B. Securely store the documents on an air-gapped network.",
        "C. Review the documents' data classification policy.",
        "D. Conduct a tabletop exercise with the team.",
      ],
      correctAnswer: "D. Conduct a tabletop exercise with the team.",
      explanation: "Tabletop exercises validate incident response procedures.",
    },
    {
      id: 30,
      text: "An administrator discovers that some files on a database server were recently encrypted. The administrator sees from the security logs that the data was last accessed by a domain user. Which of the following best describes the type of attack that occurred?",
      options: [
        "A. Insider threat",
        "B. Social engineering",
        "C. Watering-hole",
        "D. Unauthorized attacker",
      ],
      correctAnswer: "A. Insider threat",
      explanation: "An insider threat involves misuse by an authorized user.",
    },
    {
      id: 31,
      text: "An administrator finds that all user workstations and servers are displaying a message that is associated with files containing an extension of .ryk. Which of the following types of infections is present on the systems?",
      options: ["A. Virus", "B. Trojan", "C. Spyware", "D. Ransomware"],
      correctAnswer: "D. Ransomware",
      explanation:
        "Ransomware encrypts files and demands payment for recovery.",
    },
    {
      id: 32,
      text: "Which of the following are cases in which an engineer should recommend the decommissioning of a network device? (Select two).",
      options: [
        "A. The device has been moved from a production environment to a test environment.",
        "B. The device is configured to use cleartext passwords.",
        "C. The device is moved to an isolated segment on the enterprise network.",
        "D. The device is moved to a different location in the enterprise.",
        "E. The device's encryption level cannot meet organizational standards.",
        "F. The device is unable to receive authorized updates.",
      ],
      correctAnswers: [
        "E. The device's encryption level cannot meet organizational standards.",
        "F. The device is unable to receive authorized updates.",
      ],
      explanation:
        "Devices that cannot meet encryption or update requirements should be decommissioned.",
    },
    {
      id: 33,
      text: "An administrator assists the legal and compliance team with ensuring information about customer transactions is archived for the proper time period. Which of the following data policies is the administrator carrying out?",
      options: [
        "A. Compromise",
        "B. Retention",
        "C. Analysis",
        "D. Transfer",
        "E. Inventory",
      ],
      correctAnswer: "B. Retention",
      explanation:
        "Data retention policies define how long information should be stored and archived.",
    },
    {
      id: 34,
      text: "A systems administrator is working on a solution with the following requirements: Provide a secure zone, enforce a company-wide access control policy, and reduce the scope of threats. Which of the following is the systems administrator setting up?",
      options: ["A. Zero Trust", "B. AAA", "C. Non-repudiation", "D. CIA"],
      correctAnswer: "A. Zero Trust",
      explanation:
        "Zero Trust enforces strict access controls and minimizes implicit trust.",
    },
    {
      id: 35,
      text: "A security administrator needs a method to secure data in an environment that includes some form of checks so that the administrator can track any changes. Which of the following should the administrator set up to achieve this goal?",
      options: ["A. SPF", "B. GPO", "C. NAC", "D. FIM"],
      correctAnswer: "D. FIM",
      explanation:
        "File Integrity Monitoring (FIM) detects and tracks unauthorized file changes.",
    },
    {
      id: 36,
      text: "Which of the following would be the best ways to ensure only authorized personnel can access a secure facility? (Select two).",
      options: [
        "A. Fencing",
        "B. Video surveillance",
        "C. Badge access",
        "D. Access control vestibule",
        "E. Sign-in sheet",
        "F. Sensor",
      ],
      correctAnswers: ["C. Badge access", "D. Access control vestibule"],
      explanation:
        "Badge access and access control vestibules restrict entry to authorized individuals.",
    },
    {
      id: 37,
      text: "A company's marketing department collects, modifies, and stores sensitive customer data. The infrastructure team is responsible for securing the data while in transit and at rest. Which of the following data roles describes the customer?",
      options: ["A. Processor", "B. Custodian", "C. Subject", "D. Owner"],
      correctAnswer: "C. Subject",
      explanation:
        "A data subject is the individual whose personal data is being collected and processed.",
    },
    {
      id: 38,
      text: "A Chief Information Security Officer wants to monitor the company's servers for SQLi attacks and allow for comprehensive investigations if an attack occurs. The company uses SSL decryption to allow traffic monitoring. Which of the following strategies would best accomplish this goal?",
      options: [
        "A. Logging all NetFlow traffic into a SIEM",
        "B. Deploying network traffic sensors on the same subnet as the servers",
        "C. Logging endpoint and OS-specific security logs",
        "D. Enabling full packet capture for traffic entering and exiting the servers",
      ],
      correctAnswer:
        "D. Enabling full packet capture for traffic entering and exiting the servers",
      explanation:
        "Full packet capture provides detailed visibility into network traffic for investigations.",
    },
    {
      id: 39,
      text: "A client demands at least 99.99% uptime from a service provider's hosted security services. Which of the following documents includes the information the service provider should return to the client?",
      options: ["A. MOA", "B. SOW", "C. MOU", "D. SLA"],
      correctAnswer: "D. SLA",
      explanation:
        "A Service Level Agreement (SLA) defines uptime guarantees and service expectations.",
    },
  ],

  ex2: [
    {
      id: 40,
      text: "A technician needs to apply a high-priority patch to a production system. Which of the following steps should be taken first?",
      options: [
        "A. Move the system to a different network segment.",
        "B. Air gap the system.",
        "C. Create a change control request.",
        "D. Apply the patch to the system.",
      ],
      correctAnswer: "C. Create a change control request.",
      explanation:
        "Change control ensures patches are reviewed, approved, and documented before deployment in production environments.",
    },
    {
      id: 41,
      text: "Which of the following is used to validate a certificate when it is presented to a user?",
      options: ["A. CSR", "B. OCSP", "C. CA", "D. CRC"],
      correctAnswer: "B. OCSP",
      explanation:
        "OCSP (Online Certificate Status Protocol) validates whether a certificate is still valid or revoked.",
    },
    {
      id: 42,
      text: "Which of the following factors are the most important to address when formulating a training curriculum plan for a security awareness program? (Select two).",
      options: [
        "A. Channels by which the organization communicates with employees",
        "B. Cadence and duration of training events",
        "C. The reporting mechanisms for ethics violations",
        "D. Training frequency requirements for individuals who fail phishing simulations",
        "E. Secure software development training for all employees",
        "F. Threat vectors based on the industry in which the organization operates",
      ],
      correctAnswers: [
        "B. Cadence and duration of training events",
        "F. Threat vectors based on the industry in which the organization operates",
      ],
      explanation:
        "Training programs should align with relevant threat vectors and include appropriate scheduling and duration.",
    },
    {
      id: 43,
      text: "Which of the following would be the best ways to ensure only authorized personnel can access a secure facility? (Select two).",
      options: [
        "A. Video surveillance",
        "B. Sign-in sheet",
        "C. Sensor",
        "D. Fencing",
        "E. Access control vestibule",
        "F. Badge access",
      ],
      correctAnswers: ["E. Access control vestibule", "F. Badge access"],
      explanation:
        "Badge access and access control vestibules help ensure only authorized personnel enter secure facilities.",
    },
    {
      id: 44,
      text: "Which of the following can best protect against an employee inadvertently installing malware on a company system?",
      options: [
        "A. System isolation",
        "B. Least privilege",
        "C. Host-based firewall",
        "D. Application allow list",
      ],
      correctAnswer: "D. Application allow list",
      explanation:
        "Application allow listing ensures only approved applications can run on company systems.",
    },
    {
      id: 45,
      text: "Which of the following best practices gives administrators a set period to perform changes to an operational system to ensure availability and minimize business impacts?",
      options: [
        "A. Impact analysis",
        "B. Change management boards",
        "C. Scheduled downtime",
        "D. Backout plan",
      ],
      correctAnswer: "C. Scheduled downtime",
      explanation:
        "Scheduled downtime provides a controlled maintenance window for operational changes.",
    },
    {
      id: 46,
      text: "Which of the following involves an attempt to take advantage of input limitations?",
      options: [
        "A. SQL injection",
        "B. VM escape",
        "C. Buffer overflow",
        "D. Memory injection",
      ],
      correctAnswer: "C. Buffer overflow",
      explanation:
        "Buffer overflow attacks exploit improper input handling and memory limitations.",
    },
    {
      id: 47,
      text: "A company is adding a clause to its AUP that states employees are not allowed to modify the operating system on mobile devices. Which of the following vulnerabilities is the company most likely addressing?",
      options: [
        "A. Jailbreaking",
        "B. Cross-site scripting",
        "C. Side loading",
        "D. Buffer overflow",
      ],
      correctAnswer: "A. Jailbreaking",
      explanation:
        "Jailbreaking modifies device operating system restrictions and weakens built-in security controls.",
    },
    {
      id: 48,
      text: "A company is working with a vendor to perform a penetration test. Which of the following includes an estimate about the number of hours required to complete the engagement?",
      options: ["A. NDA", "B. SLA", "C. BPA", "D. SOW"],
      correctAnswer: "D. SOW",
      explanation:
        "A Statement of Work (SOW) defines project scope, timelines, and estimated work hours.",
    },
    {
      id: 49,
      text: "A systems administrator wants to prevent users from being able to access data based on their responsibilities. The administrator also wants to apply the required access structure via a simplified format. Which of the following should the administrator apply?",
      options: ["A. GPO", "B. SAML", "C. RBAC", "D. ACL"],
      correctAnswer: "C. RBAC",
      explanation:
        "Role-Based Access Control (RBAC) assigns permissions according to user responsibilities.",
    },
    {
      id: 50,
      text: "A security analyst receives alerts about an internal system sending a large amount of unusual DNS queries to systems on the internet over short periods of time during non-business hours. Which of the following is most likely occurring?",
      options: [
        "A. A logic bomb is deleting data.",
        "B. Data is being exfiltrated.",
        "C. A worm is propagating across the network.",
        "D. Ransomware is encrypting files.",
      ],
      correctAnswer: "B. Data is being exfiltrated.",
      explanation:
        "DNS tunneling is commonly used for covert data exfiltration activities.",
    },
    {
      id: 51,
      text: "A security engineer is implementing FDE for all laptops in an organization. Which of the following are the most important for the engineer to consider as part of the planning process? (Select two).",
      options: [
        "A. Digital signatures",
        "B. Data tokenization",
        "C. Key escrow",
        "D. Certificate authority linking",
        "E. Public key management",
        "F. TPM presence",
      ],
      correctAnswers: ["C. Key escrow", "F. TPM presence"],
      explanation:
        "Key escrow ensures recovery options, while TPM provides secure key storage for full disk encryption.",
    },
    {
      id: 52,
      text: "A security analyst is reviewing a log file and finds repeated successful and failed logon attempts. Which of the following best describes the action captured in this log file?",
      options: [
        "A. Forgotten password by the user",
        "B. Brute-force attack",
        "C. Failed password audit",
        "D. Privilege escalation",
      ],
      correctAnswer: "B. Brute-force attack",
      explanation:
        "Repeated login attempts and failures commonly indicate a brute-force attack.",
    },
    {
      id: 53,
      text: "A systems administrator would like to set up a system that will make it difficult or impossible to deny that someone has performed an action. Which of the following is the administrator trying to accomplish?",
      options: [
        "A. Adaptive identity",
        "B. Deception and disruption",
        "C. Non-repudiation",
        "D. Security zones",
      ],
      correctAnswer: "C. Non-repudiation",
      explanation:
        "Non-repudiation ensures users cannot deny performing an action.",
    },
    {
      id: 54,
      text: "Which of the following is considered a preventive control?",
      options: [
        "A. Log correlation",
        "B. Configuration auditing",
        "C. Incident alerts",
        "D. Segregation of duties",
      ],
      correctAnswer: "D. Segregation of duties",
      explanation:
        "Segregation of duties prevents fraud and unauthorized activities before they occur.",
    },
    {
      id: 55,
      text: "An organization wants to ensure the integrity of compiled binaries in the company's development pipeline. Which of the following security controls would best support this objective?",
      options: [
        "A. Static analysis",
        "B. SQL injection",
        "C. Code signing",
        "D. Input validation",
      ],
      correctAnswer: "C. Code signing",
      explanation:
        "Code signing verifies the authenticity and integrity of software binaries.",
    },
    {
      id: 56,
      text: "A network administrator is working on a project to deploy a load balancer in the company's cloud environment. Which of the following security requirements does this project fulfill?",
      options: [
        "A. Privacy",
        "B. Confidentiality",
        "C. Integrity",
        "D. Availability",
      ],
      correctAnswer: "D. Availability",
      explanation:
        "Load balancers improve availability by distributing traffic across multiple systems.",
    },
    {
      id: 57,
      text: "A Chief Information Security Officer wants to monitor the company's servers for SQL injection attacks and allow for comprehensive investigations if an attack occurs. Which of the following activities would best accomplish this goal?",
      options: [
        "A. Enabling full packet capture for traffic entering and exiting the servers",
        "B. Deploying network traffic sensors on the same subnet as the servers",
        "C. Logging endpoint and OS-specific security logs",
        "D. Logging all NetFlow traffic into a SIEM",
      ],
      correctAnswer:
        "A. Enabling full packet capture for traffic entering and exiting the servers",
      explanation:
        "Full packet capture provides detailed traffic analysis for attack investigations.",
    },
    {
      id: 58,
      text: "A company is developing a critical system for the government and storing project information on a file share. Which of the following describes how this data will most likely be classified? (Select two).",
      options: [
        "A. Urgent",
        "B. Public",
        "C. Restricted",
        "D. Operational",
        "E. Private",
        "F. Confidential",
      ],
      correctAnswers: ["C. Restricted", "F. Confidential"],
      explanation:
        "Government and sensitive project information is typically classified as restricted and confidential.",
    },
    {
      id: 59,
      text: "Which of the following would be most useful in determining whether the long-term cost to transfer a risk is less than the impact of the risk?",
      options: ["A. SLE", "B. RTO", "C. ALE", "D. RPO", "E. ARO"],
      correctAnswer: "C. ALE",
      explanation:
        "Annualized Loss Expectancy (ALE) estimates yearly financial risk impact.",
    },
    {
      id: 60,
      text: "An organization is leveraging a VPN between its headquarters and a branch location. Which of the following is the VPN protecting?",
      options: [
        "A. Geographic restrictions",
        "B. Data sovereignty",
        "C. Data in use",
        "D. Data in transit",
      ],
      correctAnswer: "D. Data in transit",
      explanation:
        "VPNs encrypt and protect data while it travels across networks.",
    },
    {
      id: 61,
      text: "A security analyst is investigating an alert that was produced by endpoint protection software. The analyst determines this event was a false positive triggered by an employee who downloaded a file. Which of the following is the most likely reason the download was blocked?",
      options: [
        "A. A misconfiguration in the endpoint protection software",
        "B. A zero-day vulnerability in the file",
        "C. A supply chain attack on the endpoint protection vendor",
        "D. Incorrect file permissions",
      ],
      correctAnswer:
        "A. A misconfiguration in the endpoint protection software",
      explanation:
        "False positives are commonly caused by incorrect endpoint protection configurations.",
    },
    {
      id: 62,
      text: "Which of the following steps is performed with the goal of improving the incident response process?",
      options: [
        "A. Containment",
        "B. Detection",
        "C. Recovery",
        "D. Lessons learned",
      ],
      correctAnswer: "D. Lessons learned",
      explanation:
        "Lessons learned reviews improve future incident response effectiveness.",
    },
    {
      id: 63,
      text: "Which of the following best ensures minimal downtime and data loss for servers located in geographically diverse areas?",
      options: [
        "A. High availability networking",
        "B. Generators and UPS",
        "C. Redundant cold sites",
        "D. Off-site replication",
      ],
      correctAnswer: "D. Off-site replication",
      explanation:
        "Off-site replication ensures data availability and disaster recovery across locations.",
    },
    {
      id: 64,
      text: "Visitors to a secured facility are required to check in with a photo ID and enter the facility through an access control vestibule. Which of the following best describes this form of security control?",
      options: [
        "A. Physical",
        "B. Managerial",
        "C. Operational",
        "D. Technical",
      ],
      correctAnswer: "A. Physical",
      explanation:
        "Access control vestibules and ID checks are physical security controls.",
    },
    {
      id: 65,
      text: "An engineer needs to find a solution that creates an added layer of security by preventing unauthorized access to internal company resources. Which of the following would be the best solution?",
      options: [
        "A. Jump server",
        "B. Proxy server",
        "C. RDP server",
        "D. Hypervisor",
      ],
      correctAnswer: "A. Jump server",
      explanation:
        "Jump servers provide controlled access to internal systems.",
    },
    {
      id: 66,
      text: "The Chief Information Security Officer (CISO) at a large company would like to gain an understanding of how the company's security policies compare to the requirements imposed by external regulators. Which of the following should the CISO use?",
      options: [
        "A. Penetration test",
        "B. Attestation",
        "C. Internal audit",
        "D. External examination",
      ],
      correctAnswer: "C. Internal audit",
      explanation:
        "Internal audits compare organizational controls against regulatory requirements.",
    },
    {
      id: 67,
      text: "A systems administrator is advised that an external web server is not responding properly. Firewall logs show a high volume of repeated HTTPS traffic to the server. Which of the following attacks is likely occurring?",
      options: [
        "A. Brute-force",
        "B. Directory traversal",
        "C. DDoS",
        "D. HTTPS downgrade",
      ],
      correctAnswer: "C. DDoS",
      explanation:
        "Large volumes of repeated traffic commonly indicate a Distributed Denial-of-Service attack.",
    },
    {
      id: 68,
      text: "Which of the following provides the details about the terms of a test with a third-party penetration tester?",
      options: [
        "A. Supply chain analysis",
        "B. Right-to-audit clause",
        "C. Rules of engagement",
        "D. Due diligence",
      ],
      correctAnswer: "C. Rules of engagement",
      explanation:
        "Rules of engagement define the scope, methods, and expectations of penetration testing.",
    },
    {
      id: 30,
      text: "A security engineer needs to configure an NGFW to minimize the impact of the increasing number of various traffic types during attacks. Which of the following types of rules is the engineer the most likely to configure?",
      options: [
        "A. Agent-based",
        "B. Behavioral-based",
        "C. URL-based",
        "D. Signature-based",
      ],
      correctAnswer: "B. Behavioral-based",
      explanation:
        "Behavioral-based rules detect anomalies and unusual traffic patterns.",
    },
    {
      id: 69,
      text: "Which of the following provides the details about the terms of a test with a third-party penetration tester?",
      options: [
        "A. Due diligence",
        "B. Supply chain analysis",
        "C. Right-to-audit clause",
        "D. Rules of engagement",
      ],
      correctAnswer: "D. Rules of engagement",
      explanation:
        "Rules of engagement define the terms and limitations of penetration testing activities.",
    },
    {
      id: 32,
      text: "A systems administrator is installing the latest security updates within an enterprise environment and wants this update implemented on all systems as quickly as possible. Which of the following operating system security measures will the administrator most likely use?",
      options: [
        "A. Enabling PAP",
        "B. Updating EDR profiles",
        "C. Deploying PowerShell scripts",
        "D. Pushing GPO update policies",
      ],
      correctAnswer: "D. Pushing GPO update policies",
      explanation:
        "Group Policy Objects (GPOs) allow centralized deployment of updates across enterprise systems.",
    },
    {
      id: 70,
      text: "A company that is located in an area prone to hurricanes is developing a disaster recovery plan and looking at site considerations that allow the company to continue operations. Which of the following is the best type of site for this company?",
      options: ["A. Tertiary", "B. Warm", "C. Cold", "D. Hot"],
      correctAnswer: "D. Hot",
      explanation:
        "Hot sites provide immediate operational capability during disasters.",
    },
    {
      id: 34,
      text: "A new employee logs in to the email system for the first time and notices a banner from human resources about phishing. The employee hovers over a few of the links within the email and discovers that the links do not correspond to links associated with the company. Which of the following attack vectors is most likely being used?",
      options: [
        "A. Default credentials",
        "B. Business email compromise",
        "C. Social engineering",
        "D. Unsecured network",
      ],
      correctAnswer: "C. Social engineering",
      explanation:
        "Phishing emails are a common form of social engineering attack.",
    },
    {
      id: 71,
      text: "A security analyst is reviewing the source code of an application in order to identify vulnerabilities. Which of the following kinds of analysis best describes this review?",
      options: ["A. Gap", "B. Static", "C. Impact", "D. Dynamic"],
      correctAnswer: "B. Static",
      explanation:
        "Static analysis reviews source code without executing the application.",
    },
    {
      id: 72,
      text: "A recent penetration test identified that an attacker could flood the MAC address table of network switches. Which of the following would best mitigate this type of attack?",
      options: ["A. NGFW", "B. Load balancer", "C. Port security", "D. IPS"],
      correctAnswer: "C. Port security",
      explanation:
        "Port security limits MAC addresses on switch ports to prevent MAC flooding attacks.",
    },
  ],
  ex3: [
    {
      id: 73,
      text: "A company wants to ensure its critical business services remain available even in the event of a data center failure. Which of the following solutions would BEST meet this requirement?",
      options: [
        "A. High availability clusters",
        "B. On-premises backup",
        "C. Air-gapped systems",
        "D. Log monitoring",
      ],
      correctAnswer: "A. High availability clusters",
      explanation:
        "High availability clusters distribute workloads across multiple nodes so that if one data center or node fails, services automatically fail over to another, ensuring continuity of critical business services.",
    },
    {
      id: 74,
      text: "Which of the following security controls would be most effective in preventing unauthorized access to a system by an attacker with physical access to a device?",
      options: [
        "A. Encryption",
        "B. Multifactor authentication",
        "C. Biometric authentication",
        "D. Antivirus software",
      ],
      correctAnswer: "C. Biometric authentication",
      explanation:
        "Biometric authentication ties access to a physical trait unique to the authorized user (fingerprint, face, iris), making it highly resistant to unauthorized access even when an attacker has physical possession of the device.",
    },
    {
      id: 75,
      text: "Which of the following analysis methods allows an organization to measure the exposure factor associated with organizational assets?",
      options: [
        "A. Trend-based",
        "B. Quantitative",
        "C. User-driven",
        "D. Heuristic",
      ],
      correctAnswer: "B. Quantitative",
      explanation:
        "Quantitative risk analysis uses numerical values — including exposure factor (EF), asset value (AV), and annualized rate of occurrence (ARO) — to calculate metrics like Single Loss Expectancy (SLE) and Annualized Loss Expectancy (ALE), providing measurable insight into asset risk.",
    },
    {
      id: 76,
      text: "A company captures log-in details and reviews them each week to identify conditions such as excessive log-in attempts and frequent lockouts. Which of the following should a security analyst recommend to improve security compliance monitoring?",
      options: [
        "A. Requiring a statement each week that no exceptions were noted",
        "B. Including the date and person who reviewed the information in a report",
        "C. Adding automated alerting when anomalies occur",
        "D. Masking the username in a report to protect privacy",
      ],
      correctAnswer: "C. Adding automated alerting when anomalies occur",
      explanation:
        "Automated alerting enables real-time detection of anomalies like excessive login attempts, reducing the response window compared to weekly manual reviews. This significantly improves the effectiveness of compliance monitoring.",
    },
    {
      id: 77,
      text: "An attacker successfully performed a brute-force attack on a company's web application, allowing unauthorized access to sensitive customer data. What would be the best preventive measure to mitigate this risk?",
      options: [
        "A. Enabling account lockout policies",
        "B. Using encryption for stored data",
        "C. Conducting regular vulnerability scans",
        "D. Implementing multifactor authentication",
      ],
      correctAnswer: "A. Enabling account lockout policies",
      explanation:
        "Account lockout policies directly counter brute-force attacks by limiting the number of failed login attempts before temporarily or permanently locking the account, making large-scale password guessing impractical.",
    },
    {
      id: 78,
      text: "An audit reveals that cardholder database logs are exposing account numbers inappropriately. Which of the following mechanisms would help limit the impact of this error?",
      options: [
        "A. Segmentation",
        "B. Journaling",
        "C. Hashing",
        "D. Encryption",
      ],
      correctAnswer: "D. Encryption",
      explanation:
        "Encrypting the account numbers in logs ensures that even if the logs are exposed, the data is unreadable without the decryption key. This directly limits the impact of inadvertent data exposure in log files.",
    },
    {
      id: 79,
      text: "A security manager wants to reduce the number of steps required to identify and contain basic threats. Which of the following will help achieve this goal?",
      options: ["A. SOAR", "B. SIEM", "C. NIDS", "D. DMARC"],
      correctAnswer: "A. SOAR",
      explanation:
        "Security Orchestration, Automation, and Response (SOAR) automates repetitive threat identification and containment workflows, reducing manual steps and response time for common threats. SIEM aggregates logs but requires more manual action to contain threats.",
    },
    {
      id: 80,
      text: "An organization purchased a critical business application containing sensitive data. The organization would like to ensure that the application is not exploited by common data exfiltration attacks. Which of the following approaches would best help to fulfill this requirement?",
      options: ["A. WAF", "B. Reverse proxy", "C. NAC", "D. URL scanning"],
      correctAnswer: "A. WAF",
      explanation:
        "A Web Application Firewall (WAF) inspects HTTP/S traffic and blocks common web-based attack patterns — including SQL injection, XSS, and data exfiltration attempts — at the application layer, making it the most direct control for protecting a web application from exploitation.",
    },
    {
      id: 81,
      text: "A Chief Information Security Officer (CISO) is developing procedures to guide detective and corrective activities associated with common threats, including phishing, social engineering, and business email compromise. Which of the following documents would be most relevant to revise as part of this process?",
      options: ["A. AUP", "B. BCP", "C. IRP", "D. SDLC"],
      correctAnswer: "C. IRP",
      explanation:
        "The Incident Response Plan (IRP) outlines detective and corrective procedures for handling security incidents such as phishing, social engineering, and business email compromise. It is the most relevant document for formalizing these response activities.",
    },
    {
      id: 82,
      text: "Which of the following is a type of vulnerability that involves inserting scripts into web-based applications in order to take control of the client's web browser?",
      options: [
        "A. On-path attack",
        "B. Cross-site scripting",
        "C. Zero-day exploit",
        "D. SQL injection",
      ],
      correctAnswer: "B. Cross-site scripting",
      explanation:
        "Cross-site scripting (XSS) involves injecting malicious scripts into web pages viewed by other users. When the victim's browser renders the page, the script executes in their browser context, allowing attackers to steal cookies, hijack sessions, or manipulate the DOM.",
    },
    {
      id: 83,
      text: "A certificate authority needs to post information about expired certificates. Which of the following would accomplish this task?",
      options: ["A. PKI", "B. CRL", "C. TPM", "D. CSR"],
      correctAnswer: "B. CRL",
      explanation:
        "A Certificate Revocation List (CRL) is published by a certificate authority and contains a list of digital certificates that have been revoked or expired before their scheduled expiration date. Clients check the CRL to validate certificate status.",
    },
    {
      id: 84,
      text: "Which of the following is a type of vulnerability that refers to the unauthorized installation of applications on a device through means other than the official application store?",
      options: [
        "A. Side loading",
        "B. Cross-site scripting",
        "C. Buffer overflow",
        "D. Jailbreaking",
      ],
      correctAnswer: "A. Side loading",
      explanation:
        "Side loading refers to installing applications on a device from sources outside the official app store (e.g., installing an APK directly on Android). This bypasses the vetting process of official stores and can introduce malware or untrusted code.",
    },
    {
      id: 85,
      text: "A malicious actor is trying to access sensitive financial information from a company's database by intercepting and reusing log-in credentials. Which of the following attacks is the malicious actor attempting?",
      options: [
        "A. Password spraying",
        "B. On-path",
        "C. SQL injection",
        "D. Brute-force",
      ],
      correctAnswer: "B. On-path",
      explanation:
        "An on-path (formerly man-in-the-middle) attack involves intercepting communications between two parties to capture credentials or session tokens. Reusing captured credentials to gain unauthorized access is a hallmark of this attack type.",
    },
    {
      id: 86,
      text: "Which of the following actions best addresses a vulnerability found on a company's web server?",
      options: [
        "A. Monitoring",
        "B. Decommissioning",
        "C. Patching",
        "D. Segmentation",
      ],
      correctAnswer: "C. Patching",
      explanation:
        "Patching directly remediates the vulnerability by applying the vendor-supplied fix or update. It is the most effective remediation action for known vulnerabilities on a web server, eliminating the flaw rather than just detecting or containing it.",
    },
    {
    id: 87,
    text: "A company relies on open-source software libraries to build the software used by its customers. Which of the following vulnerability types would be the most difficult to remediate due to the company's reliance on open-source libraries?",
    options: [
      "A. Cross-site scripting",
      "B. Buffer overflow",
      "C. SQL injection",
      "D. Zero-day",
    ],
    correctAnswer: "D. Zero-day",
    explanation: "Zero-day vulnerabilities are unknown to the vendor and have no available patch. When a company depends on open-source libraries, it cannot directly control or expedite remediation — it must wait for the open-source maintainers to discover, patch, and release a fix, making these the hardest to remediate.",
  },
  {
    id: 88,
    text: "A company plans to secure its systems by: 1. Preventing users from sending sensitive data over corporate email 2. Restricting access to potentially harmful websites. Which of the following features should the company set up? (Select two)",
    options: [
      "A. Stateful firewall",
      "B. DNS filtering",
      "C. Guardrails",
      "D. Antivirus signatures",
      "E. File integrity monitoring",
      "F. DLP software",
    ],
    correctAnswers: ["B. DNS filtering", "F. DLP software"],
    explanation: "DNS filtering blocks access to harmful or unauthorized websites by intercepting DNS queries before a connection is established. Data Loss Prevention (DLP) software inspects outbound traffic — including email — and prevents users from sending sensitive data outside the organization.",
  },
  {
    id: 89,
    text: "A network administrator wants to ensure that network traffic is highly secure while in transit. Which of the following actions best describes the actions the network administrator should take?",
    options: [
      "A. Ensure that NAC is enforced on all network segments, and confirm that firewalls have updated policies to block unauthorized traffic.",
      "B. Ensure only TLS and other encrypted protocols are selected for use on the network, and only permit authorized traffic via secure protocols.",
      "C. Configure the perimeter IPS to block inbound HTTPS directory traversal traffic, and verify that signatures are updated on a daily basis.",
      "D. Ensure the EDR software monitors for unauthorized applications that could be used by threat actors, and configure alerts for the security team.",
    ],
    correctAnswer: "B. Ensure only TLS and other encrypted protocols are selected for use on the network, and only permit authorized traffic via secure protocols.",
    explanation: "Securing traffic in transit requires encryption. Enforcing TLS and other encrypted protocols ensures data cannot be read or tampered with as it traverses the network. The other options address access control, intrusion prevention, or endpoint monitoring — important controls, but not specifically focused on in-transit data security.",
  },
  {
    id: 90,
    text: "An organization is required to provide assurance that its controls are properly designed and operating effectively. Which of the following reports will best achieve the objective?",
    options: [
      "A. Vulnerability assessment",
      "B. Red teaming",
      "C. Independent audit",
      "D. Penetration testing",
    ],
    correctAnswer: "C. Independent audit",
    explanation: "An independent audit provides formal, third-party assurance that controls are properly designed and operating effectively — directly satisfying compliance assurance requirements. Vulnerability assessments and penetration testing identify weaknesses but do not provide formal operational assurance over controls.",
  },
  {
    id: 91,
    text: "As part of new compliance audit requirements, multiple servers need to be segmented on different networks and should be reachable only from authorized internal systems. Which of the following would meet the requirements?",
    options: [
      "A. Implement a new IPsec tunnel from internal resources.",
      "B. Configure firewall rules to block external access to internal resources.",
      "C. Deploy an internal jump server to access resources.",
      "D. Set up a VPN to allow internal access from public networks.",
    ],
    correctAnswer: "C. Deploy an internal jump server to access resources.",
    explanation: "A jump server (bastion host) acts as a controlled access point between network segments, ensuring only authorized internal systems can reach the segmented servers. It enforces least-privilege access while satisfying the requirement that servers are reachable only from approved internal systems.",
  },
  {
    id: 92,
    text: "Which of the following is the stage in an investigation when forensic images are obtained?",
    options: [
      "A. Preservation",
      "B. E-discovery",
      "C. Reporting",
      "D. Acquisition",
    ],
    correctAnswer: "D. Acquisition",
    explanation: "Acquisition is the forensic phase in which investigators collect and create bit-for-bit copies (forensic images) of storage media or system memory. Preservation comes before acquisition and focuses on preventing alteration of evidence, while acquisition is the act of actually obtaining the forensic image.",
  },
  {
    id: 93,
    text: "Which of the following is the best way to validate the integrity and availability of a disaster recovery site?",
    options: [
      "A. Lead a simulated failover",
      "B. Conduct a tabletop exercise",
      "C. Periodically test the generators",
      "D. Develop requirements for database encryption",
    ],
    correctAnswer: "A. Lead a simulated failover",
    explanation: "A simulated failover actually exercises the disaster recovery site end-to-end by redirecting live or test workloads, validating both the integrity of replicated data and the availability of systems. Tabletop exercises are discussion-based and do not test actual system functionality.",
  },
  {
    id: 94,
    text: "An administrator is creating a secure method for a contractor to access a test environment. Which of the following would provide the contractor with the best access to the test environment?",
    options: [
      "A. Proxy server",
      "B. Jump server",
      "C. RDP server",
      "D. Application server",
    ],
    correctAnswer: "B. Jump server",
    explanation: "A jump server provides a hardened, audited intermediary through which the contractor accesses the test environment, without exposing internal resources directly. It enforces controlled, logged access and limits the contractor's network footprint to only what is needed.",
  },
  {
    id: 95,
    text: "Which of the following security concepts is accomplished when granting access after an individual has logged into a computer network?",
    options: [
      "A. Authentication",
      "B. Authorization",
      "C. Identification",
      "D. Non-repudiation",
    ],
    correctAnswer: "B. Authorization",
    explanation: "Authorization determines what resources or actions an authenticated user is permitted to access. It occurs after authentication (verifying who the user is) and governs what that verified user is allowed to do on the network.",
  },
  ],
  ex4: [
  {
    id: 96,
    text: "Due to a cyberattack, a company's IT systems were not operational for an extended period of time. The company wants to measure how quickly the systems must be restored in order to minimize business disruption. Which of the following would the company most likely use?",
    options: [
      "A. Recovery point objective",
      "B. Risk appetite",
      "C. Risk tolerance",
      "D. Recovery time objective",
      "E. Mean time between failure",
    ],
    correctAnswer: "D. Recovery time objective",
    explanation:
      "Recovery Time Objective (RTO) defines the maximum acceptable downtime after an incident.",
  },
  {
    id: 97,
    text: "Which of the following should a security team use to document persistent vulnerabilities with related recommendations?",
    options: [
      "A. Audit report",
      "B. Risk register",
      "C. Compliance report",
      "D. Penetration test",
    ],
    correctAnswer: "B. Risk register",
    explanation:
      "A risk register tracks identified risks, vulnerabilities, and mitigation recommendations.",
  },
  {
    id: 98,
    text: "A malicious actor is trying to access sensitive financial information from a company's database by intercepting and reusing log-in credentials. Which of the following attacks is the malicious actor attempting?",
    options: [
      "A. SQL injection",
      "B. On-path",
      "C. Brute-force",
      "D. Password spraying",
    ],
    correctAnswer: "B. On-path",
    explanation:
      "An on-path attack intercepts and potentially reuses credentials during communication.",
  },
  {
    id: 99,
    text: "A new employee accessed an unauthorized website. An investigation found that the employee violated the company's rules. Which of the following did the employee violate?",
    options: [
      "A. MOU",
      "B. AUP",
      "C. NDA",
      "D. MOA",
    ],
    correctAnswer: "B. AUP",
    explanation:
      "An Acceptable Use Policy (AUP) defines permitted and prohibited user activities.",
  },
  {
    id: 100,
    text: "A network engineer is increasing the overall security of network devices and needs to harden the devices. Which of the following will best accomplish this task?",
    options: [
      "A. Configuring centralized logging",
      "B. Generating local administrator accounts",
      "C. Replacing Telnet with SSH",
      "D. Enabling HTTP administration",
    ],
    correctAnswer: "C. Replacing Telnet with SSH",
    explanation:
      "SSH encrypts administrative sessions, making it more secure than Telnet.",
  },
  {
    id: 101,
    text: "A company's accounting department receives an urgent payment message from the company's bank domain with instructions to wire transfer funds. The sender requests that the transfer be completed as soon as possible. Which of the following attacks is described?",
    options: [
      "A. Business email compromise",
      "B. Vishing",
      "C. Spear phishing",
      "D. Impersonation",
    ],
    correctAnswer: "A. Business email compromise",
    explanation:
      "Business Email Compromise (BEC) uses trusted-looking emails to trick employees into transferring funds.",
  },
  {
    id: 102,
    text: "A company filed a complaint with its IT service provider after the company discovered the service provider's external audit team had access to some of the company's confidential information. Which of the following is the most likely reason the company filed the complaint?",
    options: [
      "A. The MOU had basic clauses from a template.",
      "B. A SOW had not been agreed to by the client.",
      "C. A WO had not been mutually approved.",
      "D. A required NDA had not been signed.",
    ],
    correctAnswer: "D. A required NDA had not been signed.",
    explanation:
      "NDAs protect confidential information shared with third parties.",
  },
  {
    id: 103,
    text: "An engineer has ensured that the switches are using the latest OS, the servers have the latest patches, and the endpoints' definitions are up to date. Which of the following will these actions most effectively prevent?",
    options: [
      "A. Zero-day attacks",
      "B. Insider threats",
      "C. End-of-life support",
      "D. Known exploits",
    ],
    correctAnswer: "D. Known exploits",
    explanation:
      "Patching and updates primarily protect against known vulnerabilities and exploits.",
  },
  {
    id: 104,
    text: "A company captures log-in details and reviews them each week to identify conditions such as excessive log-in attempts and frequent lockouts. Which of the following should a security analyst recommend to improve security compliance monitoring?",
    options: [
      "A. Including the date and person who reviewed the information in a report",
      "B. Adding automated alerting when anomalies occur",
      "C. Requiring a statement each week that no exceptions were noted",
      "D. Masking the username in a report to protect privacy",
    ],
    correctAnswer: "B. Adding automated alerting when anomalies occur",
    explanation:
      "Automated alerts improve monitoring efficiency and provide faster response to anomalies.",
  },
  {
    id: 105,
    text: "A security team is in the process of hardening the network against externally crafted malicious packets. Which of the following is the most secure method to protect the internal network?",
    options: [
      "A. Anti-malware solutions",
      "B. Host-based firewalls",
      "C. Intrusion prevention systems",
      "D. Network access control",
      "E. Network allow list",
    ],
    correctAnswer: "C. Intrusion prevention systems",
    explanation:
      "IPS solutions actively inspect and block malicious network traffic.",
  },
  {
    id: 106,
    text: "Which of the following should a systems administrator use to decrease the company's hardware attack surface?",
    options: [
      "A. Replication",
      "B. Isolation",
      "C. Centralization",
      "D. Virtualization",
    ],
    correctAnswer: "D. Virtualization",
    explanation:
      "Virtualization reduces reliance on physical hardware and minimizes attack surfaces.",
  },
  {
    id: 107,
    text: "Which of the following activities should a systems administrator perform to quarantine a potentially infected system?",
    options: [
      "A. Move the device into an air-gapped environment.",
      "B. Disable remote log-in through Group Policy.",
      "C. Convert the device into a sandbox.",
      "D. Remote wipe the device using the MDM platform.",
    ],
    correctAnswer: "A. Move the device into an air-gapped environment.",
    explanation:
      "Air-gapping isolates infected systems from networks to prevent spread.",
  },
  {
    id: 108,
    text: "A company is using a legacy FTP server to transfer financial data to a third party. The legacy system does not support SFTP, so a compensating control is needed to protect the sensitive financial data in transit. Which of the following would be the most appropriate for the company to use?",
    options: [
      "A. Telnet connection",
      "B. SSH tunneling",
      "C. Patch installation",
      "D. Full disk encryption",
    ],
    correctAnswer: "B. SSH tunneling",
    explanation:
      "SSH tunneling encrypts insecure FTP traffic during transmission.",
  },
  {
    id: 109,
    text: "A security manager wants to reduce the number of steps required to identify and contain basic threats. Which of the following will help achieve this goal?",
    options: [
      "A. SOAR",
      "B. SIEM",
      "C. DMARC",
      "D. NIDS",
    ],
    correctAnswer: "A. SOAR",
    explanation:
      "SOAR automates threat detection and response workflows.",
  },
  {
    id: 110,
    text: "A company is implementing a policy to allow employees to use their personal equipment for work. However, the company wants to ensure that only company-approved applications can be installed. Which of the following addresses this concern?",
    options: [
      "A. MDM",
      "B. Containerization",
      "C. DLP",
      "D. FIM",
    ],
    correctAnswer: "A. MDM",
    explanation:
      "Mobile Device Management (MDM) enforces application and device policies.",
  },
  {
    id: 111,
    text: "An alert references attacks associated with a zero-day exploit. An analyst places a bastion host in the network to reduce the risk of the exploit. Which of the following types of controls is the analyst implementing?",
    options: [
      "A. Compensating",
      "B. Detective",
      "C. Operational",
      "D. Physical",
    ],
    correctAnswer: "A. Compensating",
    explanation:
      "Compensating controls reduce risk when direct mitigation is unavailable.",
  },
  {
    id: 112,
    text: "A security administrator is implementing encryption on all hard drives in an organization. Which of the following security concepts is the administrator applying?",
    options: [
      "A. Integrity",
      "B. Authentication",
      "C. Zero Trust",
      "D. Confidentiality",
    ],
    correctAnswer: "D. Confidentiality",
    explanation:
      "Encryption protects confidentiality by preventing unauthorized data access.",
  },
  {
    id: 113,
    text: "A Chief Information Security Officer is developing procedures to guide detective and corrective activities associated with common threats, including phishing, social engineering, and business email compromise. Which of the following documents would be most relevant to revise as part of this process?",
    options: [
      "A. SDLC",
      "B. IRP",
      "C. BCP",
      "D. AUP",
    ],
    correctAnswer: "B. IRP",
    explanation:
      "An Incident Response Plan (IRP) defines procedures for responding to security incidents.",
  },
  {
    id: 114,
    text: "An administrator wants to automate an account permissions update for a large number of accounts. Which of the following would best accomplish this task?",
    options: [
      "A. Security groups",
      "B. Federation",
      "C. User provisioning",
      "D. Vertical scaling",
    ],
    correctAnswer: "C. User provisioning",
    explanation:
      "User provisioning automates account creation and permission management.",
  },
  {
    id: 115,
    text: "Which of the following is the fastest and most cost-effective way to confirm a third-party supplier's compliance with security obligations?",
    options: [
      "A. Attestation report",
      "B. Third-party audit",
      "C. Vulnerability assessment",
      "D. Penetration testing",
    ],
    correctAnswer: "B. Third-party audit",
    explanation:
      "Third-party audits validate compliance with security requirements.",
  }
],
ex6:
[
  {
  id: 116,
  text: "Which of the following should an analyst consider when performing a business impact analysis? (Select two).",
  options: [
    "A. ARO",
    "B. RPO",
    "C. SLA",
    "D. ALE",
    "E. SLE",
    "F. RTO",
  ],
  correctAnswers: ["B. RPO", "F. RTO"],
  explanation:
    "A business impact analysis focuses on recovery objectives. RPO defines acceptable data loss, and RTO defines acceptable downtime.",
},
{
  id: 117,
  text: "After failing an audit twice, an organization has been ordered by a government regulatory agency to pay fines. Which of the following caused this action?",
  options: [
    "A. Contract violations",
    "B. Government sanctions",
    "C. Rules of engagement",
    "D. Non-compliance",
  ],
  correctAnswer: "D. Non-compliance",
  explanation:
    "Failure to meet regulatory requirements results in non-compliance, which can lead to fines and penalties.",
},
{
  id: 118,
  text: "Which of the following agreement types is used to limit external discussions?",
  options: [
    "A. MSA",
    "B. BPA",
    "C. SLA",
    "D. NDA",
  ],
  correctAnswer: "D. NDA",
  explanation:
    "A Non-Disclosure Agreement (NDA) restricts the sharing of confidential information with external parties.",
},
{
  id: 119,
  text: "A business needs a recovery site but does not require immediate failover. The business also wants to reduce the workload required to recover from an outage. Which of the following recovery sites is the best option?",
  options: [
    "A. Hot",
    "B. Warm",
    "C. Cold",
    "D. Geographically dispersed",
  ],
  correctAnswer: "B. Warm",
  explanation:
    "A warm site balances recovery speed and cost by providing partially configured systems.",
},
{
  id: 120,
  text: "The local administrator account for a company's VPN appliance was used to log in to the remote management interface. Which of the following would have most likely prevented this from happening?",
  options: [
    "A. Changing the default password",
    "B. Assigning individual user IDs",
    "C. Using least privilege",
    "D. Reviewing logs more frequently",
  ],
  correctAnswer: "B. Assigning individual user IDs",
  explanation:
    "Individual user IDs provide accountability and reduce reliance on shared administrative accounts.",
},
{
  id: 121,
  text: "A security analyst is reviewing logs and discovers the following output: 149.34.228.10 - - [28/Jan/2023:16:32:45 -0300] 'GET / HTTP/1.0' User-Agent: $(/bin/sh/ id) 200 397. Which of the following should be used to best mitigate this type of attack?",
  options: [
    "A. Input sanitization",
    "B. Secure cookies",
    "C. Static code analysis",
    "D. Sandboxing",
  ],
  correctAnswer: "A. Input sanitization",
  explanation:
    "The payload indicates command injection. Input sanitization helps prevent malicious commands from being executed.",
},
{
  id: 122,
  text: "Which of the following is a benefit of launching a bug bounty program? (Select two).",
  options: [
    "A. Reduced cost of managing the program",
    "B. Increased security awareness for the workforce",
    "C. Reduction in the number of zero-day vulnerabilities",
    "D. Improved reputation for the organization",
    "E. Quicker discovery of vulnerabilities",
    "F. Improved patch management process",
  ],
  correctAnswers: [
    "D. Improved reputation for the organization",
    "E. Quicker discovery of vulnerabilities",
  ],
  explanation:
    "Bug bounty programs encourage external researchers to identify vulnerabilities and can improve an organization's security reputation.",
},
{
  id: 123,
  text: "A university employee logged on to the academic server and attempted to guess the system administrators’ log-in credentials. Which of the following security measures would best detect the employee's attempts to gain access to the administrators’ accounts?",
  options: [
    "A. Firewall",
    "B. User activity logs",
    "C. Two-factor authentication",
    "D. Intrusion prevention system",
  ],
  correctAnswer: "B. User activity logs",
  explanation:
    "User activity logs can reveal repeated authentication attempts and suspicious account activity.",
},
{
  id: 124,
  text: "Which of the following would be the best way to test resiliency in the event of a primary power failure?",
  options: [
    "A. Tabletop exercise",
    "B. Parallel processing",
    "C. Simulation testing",
    "D. Production failover",
  ],
  correctAnswer: "D. Production failover",
  explanation:
    "Production failover testing validates that systems continue operating during actual power outages.",
},
{
  id: 125,
  text: "Which of the following activities are associated with vulnerability management? (Select two).",
  options: [
    "A. Prioritization",
    "B. Containment",
    "C. Reporting",
    "D. Exploiting",
    "E. Tabletop exercise",
    "F. Correlation",
  ],
  correctAnswers: [
    "A. Prioritization",
    "C. Reporting",
  ],
  explanation:
    "Vulnerability management includes prioritizing vulnerabilities and reporting findings for remediation.",
},
{
  id: 126,
  text: "Which of the following would most likely be deployed to obtain and analyze attacker activity and techniques?",
  options: [
    "A. Layer 3 switch",
    "B. Firewall",
    "C. Honeypot",
    "D. IDS",
  ],
  correctAnswer: "C. Honeypot",
  explanation:
    "A honeypot is designed to attract attackers and collect information about their methods and behavior.",
},
{
  id: 127,
  text: "A security analyst is reviewing logs to identify the origination of command-and-control traffic originating from a compromised device within the on-premises network. Which of the following is the best log to review?",
  options: [
    "A. Antivirus",
    "B. Firewall",
    "C. Application",
    "D. IDS",
  ],
  correctAnswer: "B. Firewall",
  explanation:
    "Firewall logs provide visibility into outbound and inbound communications used for command-and-control traffic.",
},
{
  id: 128,
  text: "Which of the following should an internal auditor check for first when conducting an audit of the organization's risk management program?",
  options: [
    "A. Business impact analysis",
    "B. Policies and procedures",
    "C. Vulnerability assessment",
    "D. Asset management",
  ],
  correctAnswer: "B. Policies and procedures",
  explanation:
    "Auditors typically review policies and procedures first to establish governance and compliance requirements.",
},
{
  id: 129,
  text: "A security analyst wants to better understand the behavior of users and devices to gain visibility into potential malicious activities. The analyst needs a control to detect when actions deviate from a common baseline. Which of the following should the analyst use?",
  options: [
    "A. Sandbox",
    "B. Endpoint detection and response",
    "C. Antivirus",
    "D. Intrusion prevention system",
  ],
  correctAnswer: "B. Endpoint detection and response",
  explanation:
    "EDR solutions establish behavioral baselines and identify anomalous activity on endpoints.",
},
{
  id: 130,
  text: "The private key for a website was stolen, and a new certificate has been issued. Which of the following needs to be updated next?",
  options: [
    "A. CRL",
    "B. SCEP",
    "C. CSR",
    "D. OCSP",
  ],
  correctAnswer: "A. CRL",
  explanation:
    "The compromised certificate should be added to the Certificate Revocation List (CRL).",
},
{
  id: 131,
  text: "Which of the following can be used to compromise a system that is running an RTOS?",
  options: [
    "A. Memory injection",
    "B. Replay attack",
    "C. Ransomware",
    "D. Cross-site scripting",
  ],
  correctAnswer: "A. Memory injection",
  explanation:
    "Memory injection attacks can manipulate running processes in embedded and real-time operating systems.",
},
{
  id: 132,
  text: "Which of the following is a benefit of vendor diversity?",
  options: [
    "A. Patch availability",
    "B. Zero-day resiliency",
    "C. Load balancing",
    "D. Secure configuration guide applicability",
  ],
  correctAnswer: "B. Zero-day resiliency",
  explanation:
    "Vendor diversity reduces the risk that a single vulnerability affects all systems simultaneously.",
},
{
  id: 133,
  text: "A company is aware of a given security risk and chooses not to accept responsibility. Which of the following best describes this risk mitigation strategy?",
  options: [
    "A. Transfer",
    "B. Exemption",
    "C. Avoid",
    "D. Exception",
  ],
  correctAnswer: "A. Transfer",
  explanation:
    "Risk transfer shifts responsibility to another party, such as through insurance or outsourcing.",
},
{
  id: 134,
  text: "An organization is experiencing a security incident involving a command-and-control server. Which of the following logs should be analyzed to identify the impacted host? (Select two)",
  options: [
    "A. Authentication",
    "B. Database",
    "C. Network",
    "D. Firewall",
    "E. Application",
    "F. DHCP",
  ],
  correctAnswers: [
    "C. Network",
    "D. Firewall",
  ],
  explanation:
    "Network and firewall logs can identify systems communicating with command-and-control infrastructure.",
},
{
  id: 135,
  text: "A security administrator notices unused, accessible ports are open to the network. Which of the following actions would the administrator most likely recommend to the team?",
  options: [
    "A. Monitoring",
    "B. Decommissioning",
    "C. Isolating",
    "D. Patching",
  ],
  correctAnswer: "B. Decommissioning",
  explanation:
    "Removing or disabling unnecessary services and ports reduces the attack surface.",
},
{
  id: 136,
  text: "A security analyst is investigating an incident in which a workstation was redirecting users to malicious websites. The analyst determined that the hosts file was modified to include mapping to malicious URLs. Which of the following logs should the analyst use to confirm that the file was modified?",
  options: [
    "A. Application",
    "B. Firewall",
    "C. IDS",
    "D. Endpoint",
  ],
  correctAnswer: "D. Endpoint",
  explanation:
    "Endpoint logs provide file modification and system activity details needed to confirm hosts file changes.",
},
{
  id: 137,
  text: "Which of the following is prevented by proper data sanitization?",
  options: [
    "A. Hackers' ability to obtain data from used hard drives",
    "B. Devices reaching end-of-life and losing support",
    "C. Disclosure of sensitive data through incorrect classification",
    "D. Incorrect inventory data leading to a laptop shortage",
  ],
  correctAnswer: "A. Hackers' ability to obtain data from used hard drives",
  explanation:
    "Data sanitization securely removes data before disposal or reuse of storage media.",
},
{
  id: 138,
  text: "Which of the following describes the procedures a penetration tester must follow while conducting a test?",
  options: [
    "A. Rules of engagement",
    "B. Rules of acceptance",
    "C. Rules of understanding",
    "D. Rules of execution",
  ],
  correctAnswer: "A. Rules of engagement",
  explanation:
    "Rules of engagement define the scope, boundaries, and procedures of a penetration test.",
},
{
  id: 139,
  text: "A security analyst learns that an attack vector, used as part of a recent incident, was a well-known IoT device exploit. The analyst needs to review logs to identify the time of the initial exploit. Which of the following logs should the analyst review first?",
  options: [
    "A. Endpoint",
    "B. Application",
    "C. Firewall",
    "D. NAC",
  ],
  correctAnswer: "C. Firewall",
  explanation:
    "Firewall logs can reveal the first malicious connection attempt associated with the exploit.",
},
{
  id: 140,
  text: "A group of developers has a shared backup account to access the source code repository. Which of the following is the best way to secure the backup account if there is an SSO failure?",
  options: [
    "A. RAS",
    "B. EAP",
    "C. SAML",
    "D. PAM",
  ],
  correctAnswer: "D. PAM",
  explanation:
    "Privileged Access Management (PAM) secures privileged and shared accounts through monitoring and control.",
},
{
  id: 141,
  text: "Which of the following should a company use to provide proof of external network security testing?",
  options: [
    "A. Business impact analysis",
    "B. Supply chain analysis",
    "C. Vulnerability assessment",
    "D. Third-party attestation",
  ],
  correctAnswer: "D. Third-party attestation",
  explanation:
    "Third-party attestation provides independent verification that external security testing was performed.",
},
{
  id: 142,
  text: "An employee clicked a link in an email from a payment website that asked the employee to update contact information. The employee entered the log-in information but received a 'page not found' error message. Which of the following types of social engineering attacks occurred?",
  options: [
    "A. Brand impersonation",
    "B. Pretexting",
    "C. Typosquatting",
    "D. Phishing",
  ],
  correctAnswer: "D. Phishing",
  explanation:
    "Phishing attacks trick users into submitting credentials to fraudulent websites.",
},
{
  id: 143,
  text: "A company that is located in an area prone to hurricanes is developing a disaster recovery plan and looking at site considerations that allow the company to immediately continue operations. Which of the following is the best type of site for this company?",
  options: [
    "A. Cold",
    "B. Tertiary",
    "C. Warm",
    "D. Hot",
  ],
  correctAnswer: "D. Hot",
  explanation:
    "A hot site is fully operational and allows immediate continuation of business operations.",
},
{
  id: 144,
  text: "A company prevented direct access from the database administrators' workstations to the network segment that contains database servers. Which of the following should a database administrator use to access the database servers?",
  options: [
    "A. Jump server",
    "B. RADIUS",
    "C. HSM",
    "D. Load balancer",
  ],
  correctAnswer: "A. Jump server",
  explanation:
    "A jump server provides a secure intermediary system for administrative access.",
},
{
  id: 145,
  text: "An organization's internet-facing website was compromised when an attacker exploited a buffer overflow. Which of the following should the organization deploy to best protect against similar attacks in the future?",
  options: [
    "A. NGFW",
    "B. WAF",
    "C. TLS",
    "D. SD-WAN",
  ],
  correctAnswer: "B. WAF",
  explanation:
    "A Web Application Firewall (WAF) helps protect web applications from common attacks, including buffer overflow attempts.",
},
{
  id: 146,
  text: "An administrator notices that several users are logging in from suspicious IP addresses. After speaking with the users, the administrator determines that the employees were not logging in from those IP addresses and resets the affected users’ passwords. Which of the following should the administrator implement to prevent this type of attack from succeeding in the future?",
  options: [
    "A. Multifactor authentication",
    "B. Permissions assignment",
    "C. Access management",
    "D. Password complexity",
  ],
  correctAnswer: "A. Multifactor authentication",
  explanation:
    "MFA provides an additional layer of authentication that protects against stolen credentials.",
},
{
  id: 147,
  text: "A company is required to use certified hardware when building networks. Which of the following best addresses the risks associated with procuring counterfeit hardware?",
  options: [
    "A. A thorough analysis of the supply chain",
    "B. A legally enforceable corporate acquisition policy",
    "C. A right to audit clause in vendor contracts and SOWs",
    "D. An in-depth penetration test of all suppliers and vendors",
  ],
  correctAnswer: "A. A thorough analysis of the supply chain",
  explanation:
    "Supply chain analysis helps verify hardware authenticity and reduces counterfeit procurement risks.",
},
{
  id: 148,
  text: "Which of the following provides the details about the terms of a test with a third-party penetration tester?",
  options: [
    "A. Rules of engagement",
    "B. Supply chain analysis",
    "C. Right to audit clause",
    "D. Due diligence",
  ],
  correctAnswer: "A. Rules of engagement",
  explanation:
    "Rules of engagement define the scope, limitations, and procedures for penetration testing.",
},
{
  id: 149,
  text: "Which of the following is required for an organization to properly manage its restore process in the event of system failure?",
  options: [
    "A. IRP",
    "B. DRP",
    "C. RPO",
    "D. SDLC",
  ],
  correctAnswer: "B. DRP",
  explanation:
    "A Disaster Recovery Plan (DRP) outlines restoration procedures following system failures.",
},
{
  id: 150,
  text: "Which of the following vulnerabilities is associated with installing software outside of a manufacturer’s approved software repository?",
  options: [
    "A. Jailbreaking",
    "B. Memory injection",
    "C. Resource reuse",
    "D. Side loading",
  ],
  correctAnswer: "D. Side loading",
  explanation:
    "Side loading involves installing applications from untrusted or unofficial sources.",
},
],
ex7:
[
  {
  id: 151,
  text: "Which of the following should an internal auditor check for first when conducting an audit of the organization's risk management program?",
  options: [
    "A. Policies and procedures",
    "B. Asset management",
    "C. Vulnerability assessment",
    "D. Business impact analysis",
  ],
  correctAnswer: "A. Policies and procedures",
  explanation:
    "Policies and procedures establish the foundation of a risk management program and are typically reviewed first during an audit.",
},
{
  id: 152,
  text: "Which of the following is a risk of conducting a vulnerability assessment?",
  options: [
    "A. A disruption of business operations",
    "B. Unauthorized access to the system",
    "C. Reports of false positives",
    "D. Finding security gaps in the system",
  ],
  correctAnswer: "C. Reports of false positives",
  explanation:
    "Vulnerability assessments can generate false positives that require manual validation before remediation efforts begin.",
},
{
  id: 153,
  text: "Which of the following should an organization use to protect its environment from external attacks conducted by an unauthorized hacker?",
  options: [
    "A. ACL",
    "B. IDS",
    "C. HIDS",
    "D. NIPS",
  ],
  correctAnswer: "D. NIPS",
  explanation:
    "A Network Intrusion Prevention System (NIPS) actively detects and blocks malicious network traffic before it reaches internal systems.",
},
{
  id: 154,
  text: "A company installed cameras and added signs to alert visitors that they are being recorded. Which of the following controls did the company implement? (Choose two.)",
  options: [
    "A. Directive",
    "B. Deterrent",
    "C. Preventive",
    "D. Detective",
    "E. Corrective",
    "F. Technical",
  ],
  correctAnswers: ["B. Deterrent", "D. Detective"],
  explanation:
    "The signs act as a deterrent control, while the cameras provide detective capabilities by recording activities.",
},
{
  id: 155,
  text: "Which of the following is the best way to securely store an encryption key for a data set in a manner that allows multiple entities to access the key when needed?",
  options: [
    "A. Public key infrastructure",
    "B. Open public ledger",
    "C. Public key encryption",
    "D. Key escrow",
  ],
  correctAnswer: "D. Key escrow",
  explanation:
    "Key escrow securely stores encryption keys and allows authorized parties to recover them when necessary.",
},
{
  id: 156,
  text: "For which of the following reasons would a systems administrator leverage a 3DES hash from an installer file that is posted on a vendor's website?",
  options: [
    "A. To test the integrity of the file",
    "B. To validate the authenticity of the file",
    "C. To activate the license for the file",
    "D. To calculate the checksum of the file",
  ],
  correctAnswer: "A. To test the integrity of the file",
  explanation:
    "Comparing the hash value verifies that the downloaded file has not been altered or corrupted.",
},
{
  id: 157,
  text: "After failing an audit twice, an organization has been ordered by a government regulatory agency to pay fines. Which of the following causes this action?",
  options: [
    "A. Non-compliance",
    "B. Contract violations",
    "C. Government sanctions",
    "D. Rules of engagement",
  ],
  correctAnswer: "A. Non-compliance",
  explanation:
    "Regulatory fines are typically imposed when an organization fails to comply with required standards or regulations.",
},
{
  id: 158,
  text: "Which of the following attacks exploits a potential vulnerability as a result of direct access to a system using weak cryptographic algorithms?",
  options: [
    "A. Password cracking",
    "B. On-path",
    "C. Digital signing",
    "D. Side-channel",
  ],
  correctAnswer: "D. Side-channel",
  explanation:
    "Side-channel attacks exploit information leaked through physical or implementation characteristics of cryptographic systems.",
},
{
  id: 159,
  text: "Which of the following security controls is most likely being used when a critical legacy server is segmented into a private network?",
  options: [
    "A. Preventive",
    "B. Compensating",
    "C. Deterrent",
    "D. Corrective",
  ],
  correctAnswer: "B. Compensating",
  explanation:
    "Network segmentation is often used as a compensating control when legacy systems cannot be fully secured.",
},
{
  id: 160,
  text: "Which of the following is most likely to be used as a just-in-time reference document within a security operations center?",
  options: [
    "A. Change management policy",
    "B. Risk profile",
    "C. Playbook",
    "D. SIEM profile",
  ],
  correctAnswer: "C. Playbook",
  explanation:
    "SOC analysts use playbooks as step-by-step operational guides during incident response activities.",
},
{
  id: 161,
  text: "Which of the following would most likely be used by attackers to perform credential harvesting?",
  options: [
    "A. Social engineering",
    "B. Supply chain compromise",
    "C. Third-party software",
    "D. Rainbow table",
  ],
  correctAnswer: "A. Social engineering",
  explanation:
    "Social engineering tricks users into revealing usernames, passwords, and other sensitive information.",
},
{
  id: 162,
  text: "An IT administrator needs to ensure data retention standards are implemented on an enterprise application. Which of the following describes the administrator's role?",
  options: [
    "A. Processor",
    "B. Custodian",
    "C. Privacy officer",
    "D. Owner",
  ],
  correctAnswer: "B. Custodian",
  explanation:
    "Custodians are responsible for implementing and maintaining data protection and retention requirements.",
},
{
  id: 163,
  text: "A network administrator wants to ensure that network traffic is highly secure while in transit. Which of the following actions best describes the actions the network administrator should take?",
  options: [
    "A. Ensure that NAC is enforced on all network segments, and confirm that firewalls have updated policies to block unauthorized traffic.",
    "B. Ensure only TLS and other encrypted protocols are selected for use on the network, and only permit authorized traffic via secure protocols.",
    "C. Configure the perimeter IPS to block inbound HTTPS directory traversal traffic, and verify that signatures are updated on a daily basis.",
    "D. Ensure the EDR software monitors for unauthorized applications that could be used by threat actors, and configure alerts for the security team.",
  ],
  correctAnswer: "B. Ensure only TLS and other encrypted protocols are selected for use on the network, and only permit authorized traffic via secure protocols.",
  explanation:
    "Encryption protocols such as TLS protect data confidentiality and integrity while data is in transit.",
},
{
  id: 164,
  text: "Which of the following definitions best describes the concept of log correlation?",
  options: [
    "A. Combining relevant logs from multiple sources into one location",
    "B. Searching and processing data to identify patterns of malicious activity",
    "C. Making a record of the events that occur in the system",
    "D. Analyzing the log files of the system components",
  ],
  correctAnswer: "B. Searching and processing data to identify patterns of malicious activity",
  explanation:
    "Log correlation links events from different sources to identify suspicious patterns and attack indicators.",
},
{
  id: 165,
  text: "An organization is required to provide assurance that its controls are properly designed and operating effectively. Which of the following reports will best achieve the objective?",
  options: [
    "A. Red teaming",
    "B. Penetration testing",
    "C. Independent audit",
    "D. Vulnerability assessment",
  ],
  correctAnswer: "C. Independent audit",
  explanation:
    "An independent audit provides formal assurance regarding the design and effectiveness of security controls.",
},
{
  id: 166,
  text: "A systems administrator successfully configures VPN access to a cloud environment. Which of the following capabilities should the administrator use to best facilitate remote administration?",
  options: [
    "A. A jump host in the shared services security zone",
    "B. An SSH server within the corporate LAN",
    "C. A reverse proxy on the firewall",
    "D. An MDM solution with conditional access",
  ],
  correctAnswer: "A. A jump host in the shared services security zone",
  explanation:
    "A jump host provides controlled and secure administrative access to remote systems.",
},
{
  id: 167,
  text: "A penetration tester enters an office building at the same time as a group of employees despite not having an access badge. Which of the following attack types is the penetration tester performing?",
  options: [
    "A. Tailgating",
    "B. Shoulder surfing",
    "C. RFID cloning",
    "D. Forgery",
  ],
  correctAnswer: "A. Tailgating",
  explanation:
    "Tailgating occurs when an unauthorized person gains physical access by following authorized personnel.",
},
{
  id: 168,
  text: "A customer of a large company receives a phone call from someone claiming to work for the company and asking for the customer's credit card information. The customer sees the caller ID is the same as the company's main phone number. Which of the following attacks is the customer most likely a target of?",
  options: [
    "A. Phishing",
    "B. Whaling",
    "C. Smishing",
    "D. Vishing",
  ],
  correctAnswer: "D. Vishing",
  explanation:
    "Vishing uses voice calls and often caller ID spoofing to trick victims into revealing sensitive information.",
},
{
  id: 169,
  text: "Which of the following objectives is best achieved by a tabletop exercise?",
  options: [
    "A. Familiarizing participants with the incident response process",
    "B. Deciding red and blue team rules of engagement",
    "C. Quickly determining the impact of an actual security breach",
    "D. Conducting multiple security investigations in parallel",
  ],
  correctAnswer: "A. Familiarizing participants with the incident response process",
  explanation:
    "Tabletop exercises help participants practice and understand response procedures in a discussion-based format.",
},
{
  id: 170,
  text: "The private key for a website was stolen, and a new certificate has been issued. Which of the following needs to be updated next?",
  options: [
    "A. SCEP",
    "B. CRL",
    "C. OCSP",
    "D. CSR",
  ],
  correctAnswer: "B. CRL",
  explanation:
    "The compromised certificate must be added to the Certificate Revocation List (CRL).",
},
{
  id: 171,
  text: "During a SQL update of a database, a temporary field that was created was replaced by an attacker in order to allow access to the system. Which of the following best describes this type of vulnerability?",
  options: [
    "A. Race condition",
    "B. Memory injection",
    "C. Malicious update",
    "D. Side loading",
  ],
  correctAnswer: "A. Race condition",
  explanation:
    "A race condition occurs when an attacker exploits timing gaps between operations.",
},
{
  id: 172,
  text: "Which of the following elements of digital forensics should a company use if it needs to ensure the integrity of evidence?",
  options: [
    "A. Preservation",
    "B. E-discovery",
    "C. Acquisition",
    "D. Containment",
  ],
  correctAnswer: "A. Preservation",
  explanation:
    "Preservation ensures evidence remains unchanged and maintains chain of custody.",
},
{
  id: 173,
  text: "A company suffered a critical incident where 30GB of data was exfiltrated from the corporate network. Which of the following actions is the most efficient way to identify where the system data was exfiltrated from and what location the attacker sent the data to?",
  options: [
    "A. Analyze firewall and network logs for large amounts of outbound traffic to external IP addresses or domains.",
    "B. Analyze IPS and IDS logs to find the IP addresses used by the attacker for reconnaissance scans.",
    "C. Analyze endpoint and application logs to see whether file-sharing programs were running on the company systems.",
    "D. Analyze external vulnerability scans and automated reports to identify the systems the attacker could have exploited a remote code vulnerability.",
  ],
  correctAnswer: "A. Analyze firewall and network logs for large amounts of outbound traffic to external IP addresses or domains.",
  explanation:
    "Firewall and network logs provide visibility into outbound data transfers and destination systems.",
},
{
  id: 174,
  text: "A security analyst wants to better understand the behavior of users and devices in order to gain visibility into potential malicious activities. The analyst needs a control to detect when actions deviate from a common baseline. Which of the following should the analyst use?",
  options: [
    "A. Intrusion prevention system",
    "B. Sandbox",
    "C. Endpoint detection and response",
    "D. Antivirus",
  ],
  correctAnswer: "C. Endpoint detection and response",
  explanation:
    "EDR tools monitor behavior and identify anomalies compared to established baselines.",
},
{
  id: 175,
  text: "A legal department must maintain a backup from all devices that have been shredded and recycled by a third party. Which of the following best describes this requirement?",
  options: [
    "A. Data retention",
    "B. Certification",
    "C. Sanitization",
    "D. Destruction",
  ],
  correctAnswer: "A. Data retention",
  explanation:
    "Data retention policies define how long data and backups must be preserved.",
},
{
  id: 176,
  text: "A security architect wants to prevent employees from receiving malicious attachments by email. Which of the following functions should the chosen solution do?",
  options: [
    "A. Apply IP address reputation data.",
    "B. Tap and monitor the email feed.",
    "C. Scan email traffic inline.",
    "D. Check SPF records.",
  ],
  correctAnswer: "C. Scan email traffic inline.",
  explanation:
    "Inline email scanning detects and blocks malicious attachments before delivery.",
},
{
  id: 177,
  text: "Which of the following is a compensating control for providing user access to a high-risk website?",
  options: [
    "A. Enabling threat prevention features on the firewall",
    "B. Configuring a SIEM tool to capture all web traffic",
    "C. Setting firewall rules to allow traffic from any port to that destination",
    "D. Blocking that website on the endpoint protection software",
  ],
  correctAnswer: "A. Enabling threat prevention features on the firewall",
  explanation:
    "Threat prevention capabilities reduce risk when access to a high-risk site cannot be completely blocked.",
},
{
  id: 178,
  text: "Which of the following should a security team do first before a new web server goes live?",
  options: [
    "A. Harden the virtual host.",
    "B. Create WAF rules.",
    "C. Enable network intrusion detection.",
    "D. Apply patch management.",
  ],
  correctAnswer: "A. Harden the virtual host.",
  explanation:
    "System hardening should occur before deployment to reduce the attack surface.",
},
{
  id: 179,
  text: "Which of the following would be the best solution to deploy a low-cost standby site that includes hardware and internet access?",
  options: [
    "A. Recovery site",
    "B. Cold site",
    "C. Hot site",
    "D. Warm site",
  ],
  correctAnswer: "D. Warm site",
  explanation:
    "A warm site provides hardware and connectivity at a lower cost than a hot site while reducing recovery time.",
},
{
  id: 180,
  text: "An organization wants to implement a secure solution for remote users. The users handle sensitive PHI on a regular basis and need to access an internally developed corporate application. Which of the following best meet the organization's security requirements? (Choose two.)",
  options: [
    "A. Local administrative password",
    "B. Perimeter network",
    "C. Jump server",
    "D. WAF",
    "E. MFA",
    "F. VPN",
  ],
  correctAnswers: ["E. MFA", "F. VPN"],
  explanation:
    "VPN protects data in transit while MFA provides strong authentication for sensitive environments.",
},
{
  id: 181,
  text: "Which of the following best describe the benefits of a microservices architecture when compared to a monolithic architecture? (Choose two.)",
  options: [
    "A. Easier debugging of the system",
    "B. Reduced cost of ownership of the system",
    "C. Improved scalability of the system",
    "D. Increased compartmentalization of the system",
    "E. Stronger authentication of the system",
    "F. Reduced complexity of the system",
  ],
  correctAnswers: [
    "C. Improved scalability of the system",
    "D. Increased compartmentalization of the system",
  ],
  explanation:
    "Microservices allow independent scaling of components and improve isolation between services.",
},
],
ex8:[
  {
  id: 146,
  text: "A security administrator wants to determine if the company's social engineering training is effective. Which of the following should the administrator do to complete this task?",
  options: [
    "A. Set up a honeypot",
    "B. Send out a survey",
    "C. Set up a focus group",
    "D. Conduct a phishing campaign",
  ],
  correctAnswer: "D. Conduct a phishing campaign",
  explanation:
    "Conducting a phishing campaign is the most effective way to measure employee susceptibility to social engineering attacks and evaluate training effectiveness.",
},
{
  id: 147,
  text: "Which of the following reduces oversight and places the most trust in the implementing organization?",
  options: [
    "A. Self-attestation",
    "B. Third-party assessment",
    "C. Red team exercise",
    "D. Vulnerability report",
  ],
  correctAnswer: "A. Self-attestation",
  explanation:
    "Self-attestation relies on the organization to assess and report its own compliance, requiring the least external oversight.",
},
{
  id: 148,
  text: "Which of the following is used as a control on physical and digital assets and serves as a signal for employees to identify security requirements when accessing and manipulating data?",
  options: [
    "A. Obfuscation",
    "B. Encryption",
    "C. Labeling",
    "D. Masking",
  ],
  correctAnswer: "C. Labeling",
  explanation:
    "Data labeling identifies classification levels and handling requirements for information assets.",
},
{
  id: 149,
  text: "Which of the following should an organization implement to avoid unnecessary liability after the end of a legal contract obligation with a third party?",
  options: [
    "A. Data encryption",
    "B. Data classification",
    "C. Data retention",
    "D. Data inventory",
  ],
  correctAnswer: "C. Data retention",
  explanation:
    "Data retention policies ensure information is kept only as long as required and disposed of properly when obligations end.",
},
{
  id: 150,
  text: "Which of the following risk analysis attributes measures the chance that a vulnerability will be exploited?",
  options: [
    "A. Exposure factor",
    "B. Impact",
    "C. Severity",
    "D. Likelihood",
  ],
  correctAnswer: "D. Likelihood",
  explanation:
    "Likelihood measures the probability that a threat will exploit a vulnerability.",
},
{
  id: 151,
  text: "A company prepares for an upcoming regulatory audit. The company wants to perform a gap analysis in the most cost-effective way. Which of the following will help the company achieve this goal?",
  options: [
    "A. Internal self-assessment",
    "B. Active reconnaissance",
    "C. Red team penetration test",
    "D. Tabletop exercise",
  ],
  correctAnswer: "A. Internal self-assessment",
  explanation:
    "An internal self-assessment is typically the least expensive way to identify compliance gaps before an audit.",
},
{
  id: 152,
  text: "Which of the following best describes the main difference between an MOU and an SOW?",
  options: [
    "A. An MOU is usually not legally binding, while an SOW is usually legally binding about outcomes.",
    "B. An MOU identifies engagement details, while an SOW specifies who will engage.",
    "C. An MOU requires signatures from both parties, while an SOW only requires a signature from the service provider.",
    "D. An MOU is typically very detailed about tasks, while an SOW is typically high-level.",
  ],
  correctAnswer: "A. An MOU is usually not legally binding, while an SOW is usually legally binding about outcomes.",
  explanation:
    "MOUs generally express mutual understanding, while SOWs define specific deliverables, scope, and responsibilities.",
},
{
  id: 153,
  text: "Which of the following best represents how frequently an incident is expected to happen each year?",
  options: [
    "A. RTO",
    "B. ALE",
    "C. SLE",
    "D. ARO",
  ],
  correctAnswer: "D. ARO",
  explanation:
    "Annual Rate of Occurrence (ARO) estimates the expected frequency of an event per year.",
},
{
  id: 154,
  text: "Prior to implementing a design change, the change must go through multiple steps to ensure that it does not cause any security issues. Which of the following is most likely to be one of those steps?",
  options: [
    "A. Management review",
    "B. Load testing",
    "C. Maintenance notifications",
    "D. Procedure updates",
  ],
  correctAnswer: "A. Management review",
  explanation:
    "Management review is a common part of formal change management processes.",
},
{
  id: 155,
  text: "The security department is remediating vulnerabilities that were found during an audit of newly deployed systems. Which of the following must be done to ensure compliance?",
  options: [
    "A. Confirm false positives",
    "B. Review the attack surface",
    "C. Conduct a rescan",
    "D. Report the remediations",
  ],
  correctAnswer: "C. Conduct a rescan",
  explanation:
    "A rescan validates that vulnerabilities have been successfully remediated.",
},
{
  id: 156,
  text: "A company has yearly engagements with a service provider. The general terms and conditions are the same for all engagements. Which of the following documents would provide the best way to set the general terms?",
  options: [
    "A. MSA",
    "B. NDA",
    "C. MOU",
    "D. SLA",
  ],
  correctAnswer: "A. MSA",
  explanation:
    "A Master Service Agreement establishes standard terms and conditions across multiple engagements.",
},
{
  id: 157,
  text: "The security team must identify a strategy to automatically deprovision employees who leave the company. Which of the following actions will accomplish this task?",
  options: [
    "A. Integrate MFA with applications",
    "B. Update the role-based access controls",
    "C. Build an LDAP directory to remove access",
    "D. Create scripts to disable the relevant accounts",
  ],
  correctAnswer: "D. Create scripts to disable the relevant accounts",
  explanation:
    "Automated account disablement streamlines employee offboarding and reduces risk.",
},
{
  id: 158,
  text: "Which of the following options will provide the lowest RTO and RPO for a database?",
  options: [
    "A. Snapshots",
    "B. On-site backups",
    "C. Journaling",
    "D. Hot site",
  ],
  correctAnswer: "D. Hot site",
  explanation:
    "Hot sites offer near-immediate recovery and minimal data loss.",
},
{
  id: 159,
  text: "Which of the following security controls are a company implementing by deploying HIPS? (Select two)",
  options: [
    "A. Directive",
    "B. Preventive",
    "C. Physical",
    "D. Corrective",
    "E. Compensating",
    "F. Detective",
  ],
  correctAnswers: ["B. Preventive", "F. Detective"],
  explanation:
    "HIPS can prevent malicious activity and detect suspicious behavior on hosts.",
},
{
  id: 160,
  text: "Which of the following is prevented by proper data sanitization?",
  options: [
    "A. Hackers' ability to obtain data from used hard drives",
    "B. Devices reaching end-of-life and losing support",
    "C. Disclosure of sensitive data through incorrect classification",
    "D. Incorrect inventory data leading to a laptop shortage",
  ],
  correctAnswer: "A. Hackers' ability to obtain data from used hard drives",
  explanation:
    "Data sanitization removes data from storage media before disposal or reuse.",
},
{
  id: 161,
  text: "A software developer wishes to implement an application security technique that will provide assurance of the application's integrity. Which of the following techniques will achieve this?",
  options: [
    "A. Secure cookies",
    "B. Input validation",
    "C. Static analysis",
    "D. Code signing",
  ],
  correctAnswer: "D. Code signing",
  explanation:
    "Code signing verifies software authenticity and integrity.",
},
{
  id: 162,
  text: "Which of the following attacks primarily targets insecure networks?",
  options: [
    "A. Evil twin",
    "B. Impersonation",
    "C. Watering hole",
    "D. Pretexting",
  ],
  correctAnswer: "A. Evil twin",
  explanation:
    "An evil twin attack uses a rogue wireless access point to impersonate a legitimate network.",
},
{
  id: 163,
  text: "Which of the following are the best methods for hardening end user devices? (Select two)",
  options: [
    "A. Full disk encryption",
    "B. Group-level permissions",
    "C. Account lockout",
    "D. Endpoint protection",
    "E. Proxy server",
    "F. Segmentation",
  ],
  correctAnswers: ["A. Full disk encryption", "D. Endpoint protection"],
  explanation:
    "FDE protects stored data while endpoint protection defends against malware and threats.",
},
{
  id: 164,
  text: "An organization found gaps in its software development environment and is implementing compensating controls to better protect its systems from external threats. Which of the following would be most effective? (Select two)",
  options: [
    "A. Platform hardening",
    "B. Expanded logging",
    "C. Network segmentation",
    "D. Access control",
    "E. Data encryption",
    "F. Application allow list",
  ],
  correctAnswers: ["A. Platform hardening", "F. Application allow list"],
  explanation:
    "Hardening and allow listing reduce attack surface and prevent unauthorized software execution.",
},
{
  id: 165,
  text: "An administrator implements web-filtering products but still sees that users are visiting malicious links. Which of the following configuration items does the security administrator need to review?",
  options: [
    "A. Intrusion prevention system",
    "B. Content categorization",
    "C. Encryption",
    "D. DNS service",
  ],
  correctAnswer: "B. Content categorization",
  explanation:
    "Incorrect content categorization may allow malicious sites to bypass web filters.",
},
{
  id: 166,
  text: "A recent review of logs indicate many attempts to join an internal wireless network from external devices. The connections appear to be originating from surrounding buildings. Which of the following would best help minimize the visibility of the wireless network?",
  options: [
    "A. Mobile device management",
    "B. Pre-shared keys",
    "C. Heat maps",
    "D. Site survey",
  ],
  correctAnswer: "C. Heat maps",
  explanation:
    "Heat maps help identify wireless signal leakage and optimize AP placement.",
},
{
  id: 167,
  text: "While browsing a web page, a user receives a pop-up with a link telling them to navigate to another site. To which of the following is the site vulnerable?",
  options: [
    "A. DoS",
    "B. XSS",
    "C. SQLi",
    "D. TOC",
  ],
  correctAnswer: "B. XSS",
  explanation:
    "Cross-site scripting can inject malicious pop-ups and redirects into web pages.",
},
{
  id: 168,
  text: "A security architect wants to prevent employees from receiving malicious attachments by email. Which of the following functions should the chosen solution do?",
  options: [
    "A. Apply IP address reputation data",
    "B. Tap and monitor the email feed",
    "C. Scan email traffic inline",
    "D. Check SPF records",
  ],
  correctAnswer: "C. Scan email traffic inline",
  explanation:
    "Inline email scanning inspects attachments before they reach users.",
},
{
  id: 169,
  text: "Which of the following principles requires that a company must keep files or records for a prescribed period of time before it disposes of those files or records?",
  options: [
    "A. Data verification",
    "B. Data backups",
    "C. Data archiving",
    "D. Data retention",
  ],
  correctAnswer: "D. Data retention",
  explanation:
    "Data retention policies define how long records must be preserved.",
},
{
  id: 170,
  text: "An administrator is addressing an issue with a legacy system that communicates data using an unencrypted protocol to transfer sensitive data to a third party. No software updates that use an encrypted protocol are available. Which of the following are the most appropriate compensating controls? (Select two)",
  options: [
    "A. Tokenization",
    "B. Cryptographic downgrade",
    "C. Segmentation",
    "D. Patch installation",
    "E. Data masking",
  ],
  correctAnswers: ["A. Tokenization", "C. Segmentation"],
  explanation:
    "Tokenization protects sensitive data and segmentation limits exposure when encryption cannot be implemented.",
},
{
  id: 171,
  text: "A Chief Information Security Officer is developing procedures to guide detective and corrective activities associated with common threats. Which document would be most relevant to revise?",
  options: [
    "A. SDLC",
    "B. IRP",
    "C. BCP",
    "D. AUP",
  ],
  correctAnswer: "B. IRP",
  explanation:
    "The Incident Response Plan defines detection, response, containment, and recovery activities.",
},
{
  id: 172,
  text: "A security team is in the process of hardening the network against externally crafted malicious packets. Which is the most secure method to protect the internal network?",
  options: [
    "A. Anti-malware solutions",
    "B. Host-based firewalls",
    "C. Intrusion prevention systems",
    "D. Network access control",
    "E. Network allow list",
  ],
  correctAnswer: "C. Intrusion prevention systems",
  explanation:
    "IPS solutions inspect and block malicious traffic before it reaches internal systems.",
},
{
  id: 173,
  text: "During a penetration test in a hypervisor, the security engineer is able to inject a malicious payload and access the host filesystem. Which vulnerability does this best describe?",
  options: [
    "A. VM escape",
    "B. Cross-site scripting",
    "C. Malicious update",
    "D. SQL injection",
  ],
  correctAnswer: "A. VM escape",
  explanation:
    "VM escape occurs when code running inside a virtual machine gains access to the host system.",
},
{
  id: 174,
  text: "Which element of digital forensics should a company use if it needs to ensure the integrity of evidence?",
  options: [
    "A. Preservation",
    "B. E-discovery",
    "C. Acquisition",
    "D. Containment",
  ],
  correctAnswer: "A. Preservation",
  explanation:
    "Preservation ensures evidence remains unchanged and maintains chain of custody.",
},
{
  id: 175,
  text: "A security analyst notices unusual behavior on the network. The IDS was not able to detect the activities. Which of the following should be used to help the IDS detect such attacks in the future?",
  options: [
    "A. Signatures",
    "B. Trends",
    "C. Honeypot",
    "D. Reputation",
  ],
  correctAnswer: "A. Signatures",
  explanation:
    "Updating IDS signatures improves detection of known attack patterns.",
},
{
  id: 176,
  text: "After a breach at a data processing center, administrative passwords were leaked online. Which should be used to reduce the risk of this incident in the future?",
  options: [
    "A. Password management",
    "B. Password complexity",
    "C. Password policy",
    "D. Password hashing",
  ],
  correctAnswer: "D. Password hashing",
  explanation:
    "Hashing stored passwords helps protect them even if databases are compromised.",
},
{
  id: 177,
  text: "A security analyst must protect against SQL injection, buffer overflow, and session hijacking attacks. Which solution will best achieve this goal?",
  options: [
    "A. SD-WAN",
    "B. IPS",
    "C. UTM",
    "D. WAF",
  ],
  correctAnswer: "D. WAF",
  explanation:
    "A Web Application Firewall helps protect web applications from common attacks including SQLi, session hijacking, and many injection attacks.",
},
{
  id: 178,
  text: "Which of the following should be deployed on an externally facing web server in order to establish an encrypted connection?",
  options: [
    "A. Public key",
    "B. Private key",
    "C. Asymmetric key",
    "D. Symmetric key",
  ],
  correctAnswer: "A. Public key",
  explanation:
    "The server presents its public key through its certificate to establish encrypted communications.",
},
{
  id: 179,
  text: "Which mitigation technique would most likely be used to avoid bloatware on devices?",
  options: [
    "A. Disabled ports/protocols",
    "B. Application allow list",
    "C. Default password changes",
    "D. Access control permissions",
  ],
  correctAnswer: "B. Application allow list",
  explanation:
    "Application allow listing restricts installations to approved software only.",
},
{
  id: 180,
  text: "An organization is required to provide assurance that its controls are properly designed and operating effectively. Which report will best achieve this objective?",
  options: [
    "A. Red teaming",
    "B. Penetration testing",
    "C. Independent audit",
    "D. Vulnerability assessment",
  ],
  correctAnswer: "C. Independent audit",
  explanation:
    "Independent audits provide objective assurance regarding control effectiveness.",
},
{
  id: 181,
  text: "Which of the following would a service provider supply as an assurance for a disposal service as part of a disposal process?",
  options: [
    "A. Insurance",
    "B. Certification",
    "C. Classification",
    "D. Retention",
  ],
  correctAnswer: "B. Certification",
  explanation:
    "A certificate of destruction provides evidence that disposal was completed properly.",
},
],
ex9:[
  {
  id: 188,
  text: "A site reliability engineer is designing a recovery strategy that requires quick failover to an identical site if the primary facility goes down. Which of the following types of sites should the engineer consider?",
  options: [
    "A. Recovery site",
    "B. Hot site",
    "C. Cold site",
    "D. Warm site",
  ],
  correctAnswer: "B. Hot site",
  explanation:
    "A hot site is fully operational and configured similarly to the primary site, allowing near-immediate failover with minimal downtime.",
},
{
  id: 189,
  text: "Which of the following security controls is designed to detect and respond to suspicious activity in real time on a corporate network?",
  options: [
    "A. Network firewall",
    "B. Intrusion Detection System (IDS)",
    "C. Security Information and Event Management (SIEM)",
    "D. Data Loss Prevention (DLP)",
  ],
  correctAnswer: "B. Intrusion Detection System (IDS)",
  explanation:
    "An IDS monitors network traffic and generates alerts when suspicious or malicious activity is detected.",
},
{
  id: 190,
  text: "Which of the following steps should be taken before mitigating a vulnerability in a production server?",
  options: [
    "A. Escalate the issue to the SDLC team",
    "B. Use the IR plan to evaluate the changes",
    "C. Perform a risk assessment to classify the vulnerability",
    "D. Refer to the change management policy",
  ],
  correctAnswer: "D. Refer to the change management policy",
  explanation:
    "Changes to production systems should follow established change management procedures to reduce operational risk.",
},
{
  id: 191,
  text: "A company purchased cyber insurance to address items listed on the risk register. Which of the following strategies does this represent?",
  options: [
    "A. Accept",
    "B. Transfer",
    "C. Mitigate",
    "D. Avoid",
  ],
  correctAnswer: "B. Transfer",
  explanation:
    "Cyber insurance transfers part of the financial impact of a risk to a third party.",
},
{
  id: 192,
  text: "Which of the following types of identification methods can be performed on a deployed application during runtime?",
  options: [
    "A. Dynamic analysis",
    "B. Code review",
    "C. Package monitoring",
    "D. Bug bounty",
  ],
  correctAnswer: "A. Dynamic analysis",
  explanation:
    "Dynamic analysis evaluates an application while it is running, identifying issues that may occur during execution.",
},
{
  id: 193,
  text: "An organization is preparing to export proprietary software to a customer. Which of the following is the best way to prevent the loss of intellectual property?",
  options: [
    "A. Code signing",
    "B. Obfuscation",
    "C. Tokenization",
    "D. Blockchain",
  ],
  correctAnswer: "B. Obfuscation",
  explanation:
    "Code obfuscation makes source code and logic more difficult to understand and reverse engineer.",
},
{
  id: 194,
  text: "A new corporate policy requires all staff to use multifactor authentication to access company resources. Which of the following can be utilized to set up this form of identity and access management? (Select two)",
  options: [
    "A. Authentication tokens",
    "B. Least privilege",
    "C. Biometrics",
    "D. LDAP",
    "E. Password vaulting",
    "F. SAML",
  ],
  correctAnswers: [
    "A. Authentication tokens",
    "C. Biometrics",
  ],
  explanation:
    "MFA requires two or more authentication factors. Tokens and biometrics provide separate authentication factors.",
},
{
  id: 195,
  text: "Company A jointly develops a product with Company B, which is located in a different country. Company A finds out that their intellectual property is being shared with unauthorized companies. Which of the following has been breached?",
  options: [
    "A. SLA",
    "B. AUP",
    "C. SOW",
    "D. MOA",
  ],
  correctAnswer: "D. MOA",
  explanation:
    "A Memorandum of Agreement (MOA) defines responsibilities and expectations between parties, including protection of shared intellectual property.",
},
{
  id: 196,
  text: "Which of the following provides resilience by hosting critical VMs within different IaaS providers while being maintained by internal application owners?",
  options: [
    "A. Multicloud architectures",
    "B. SaaS provider diversity",
    "C. On-premises server load balancing",
    "D. Corporate-owned, off-site locations",
  ],
  correctAnswer: "A. Multicloud architectures",
  explanation:
    "Using multiple cloud providers improves resilience and reduces dependency on a single provider.",
},
{
  id: 197,
  text: "Which of the following attacks exploits a potential vulnerability as a result of direct access to a system using weak cryptographic algorithms?",
  options: [
    "A. Password cracking",
    "B. On-path",
    "C. Digital signing",
    "D. Side-channel",
  ],
  correctAnswer: "D. Side-channel",
  explanation:
    "Side-channel attacks exploit information gained from a system's physical implementation, such as timing or power consumption.",
},
{
  id: 198,
  text: "A retail store has recently been targeted by bad actors operating from a different continent. Which of the following would best limit unauthorized access to credit card readers?",
  options: [
    "A. Configure privileged access management",
    "B. Change all user passwords",
    "C. Deploy 802.1X",
    "D. Set up time-of-day restrictions",
  ],
  correctAnswer: "C. Deploy 802.1X",
  explanation:
    "802.1X provides port-based network access control and prevents unauthorized devices from connecting to the network.",
},
{
  id: 199,
  text: "Which of the following is a directive managerial control?",
  options: [
    "A. Acceptable use policy",
    "B. Log-in warning banner",
    "C. Master service agreement",
    "D. No trespassing sign",
  ],
  correctAnswer: "A. Acceptable use policy",
  explanation:
    "An Acceptable Use Policy (AUP) directs user behavior and establishes organizational expectations.",
},
{
  id: 200,
  text: "A penetration test identifies that SMBv1 is enabled on multiple servers across an organization. The organization wants to remediate this vulnerability in the most efficient way possible. Which of the following should the organization use for this purpose?",
  options: [
    "A. GPO",
    "B. ACL",
    "C. SFTP",
    "D. DLP",
  ],
  correctAnswer: "A. GPO",
  explanation:
    "Group Policy Objects can centrally disable SMBv1 across multiple Windows systems.",
},
{
  id: 201,
  text: "A security analyst is evaluating a SaaS application that the human resources department would like to implement. The analyst requests a SOC 2 report from the SaaS vendor. Which of the following processes is the analyst most likely conducting?",
  options: [
    "A. Internal audit",
    "B. Penetration testing",
    "C. Attestation",
    "D. Due diligence",
  ],
  correctAnswer: "D. Due diligence",
  explanation:
    "Reviewing SOC reports is part of vendor due diligence to assess security controls before adoption.",
},
{
  id: 202,
  text: "Which of the following is a type of vulnerability that involves inserting scripts into web-based applications in order to take control of the client's web browser?",
  options: [
    "A. SQL injection",
    "B. Cross-site scripting",
    "C. Zero-day exploit",
    "D. On-path attack",
  ],
  correctAnswer: "B. Cross-site scripting",
  explanation:
    "XSS injects malicious scripts into web pages that execute in a user's browser.",
},
{
  id: 203,
  text: "Which of the following aspects of the data management life cycle is most directly impacted by local and international regulations?",
  options: [
    "A. Destruction",
    "B. Certification",
    "C. Retention",
    "D. Sanitization",
  ],
  correctAnswer: "C. Retention",
  explanation:
    "Regulations often specify how long data must be retained before disposal.",
},
{
  id: 204,
  text: "Users report that certain processes from a batch job are not working correctly and various resources are unavailable. An application owner provides the source and destination address information, and the errors are replicated for troubleshooting purposes. Which of the following should the security team perform next to help isolate the issue?",
  options: [
    "A. Penetration testing",
    "B. Packet capture",
    "C. Vulnerability scan",
    "D. Firewall rules analysis",
  ],
  correctAnswer: "B. Packet capture",
  explanation:
    "Packet captures provide detailed visibility into network communications and can help identify connectivity or protocol issues.",
},
{
  id: 205,
  text: "An administrator must authenticate users to systems using credentials already authenticated by a business partner's LDAP system. Which of the following should the administrator deploy to enable this functionality?",
  options: [
    "A. Media access control",
    "B. Interoperability",
    "C. OAUTH",
    "D. Federation",
  ],
  correctAnswer: "D. Federation",
  explanation:
    "Federation allows identities from one organization to be trusted and used by another organization.",
},
{
  id: 206,
  text: "An engineer has ensured that the switches are using the latest OS, the servers have the latest patches, and the endpoints' definitions are up to date. Which of the following will these actions most effectively prevent?",
  options: [
    "A. Zero-day attacks",
    "B. Insider threats",
    "C. End-of-life support",
    "D. Known exploits",
  ],
  correctAnswer: "D. Known exploits",
  explanation:
    "Patching and updating signatures primarily protect against vulnerabilities that are already known.",
},
{
  id: 207,
  text: "Which of the following should a company use to provide proof of external network security testing?",
  options: [
    "A. Business impact analysis",
    "B. Supply chain analysis",
    "C. Vulnerability assessment",
    "D. Third-party attestation",
  ],
  correctAnswer: "D. Third-party attestation",
  explanation:
    "Third-party attestation provides independent verification that testing was conducted.",
},
{
  id: 208,
  text: "A company plans to secure its systems by preventing users from sending sensitive data over corporate email and restricting access to potentially harmful websites. Which of the following features should the company set up? (Select two)",
  options: [
    "A. DLP software",
    "B. DNS filtering",
    "C. File integrity monitoring",
    "D. Stateful firewall",
    "E. Guardrails",
    "F. Antivirus signatures",
  ],
  correctAnswers: [
    "A. DLP software",
    "B. DNS filtering",
  ],
  explanation:
    "DLP prevents unauthorized data transmission, while DNS filtering blocks access to malicious websites.",
},
{
  id: 209,
  text: "Which of the following hardening techniques must be applied on a container image before deploying it to a production environment? (Select two)",
  options: [
    "A. Remove default applications",
    "B. Install a NIPS",
    "C. Disable Telnet",
    "D. Reconfigure the DNS",
    "E. Add an SFTP server",
    "F. Delete the public certificate",
  ],
  correctAnswers: [
    "A. Remove default applications",
    "C. Disable Telnet",
  ],
  explanation:
    "Reducing unnecessary software and disabling insecure services reduces the attack surface of container images.",
},
{
  id: 210,
  text: "A user sends an email that includes a digital signature for validation. Which of the following security concepts would ensure a user cannot deny they sent the email?",
  options: [
    "A. Non-repudiation",
    "B. Confidentiality",
    "C. Integrity",
    "D. Authentication",
  ],
  correctAnswer: "A. Non-repudiation",
  explanation:
    "Digital signatures provide proof of origin, preventing senders from denying they sent a message.",
},
{
  id: 211,
  text: "The board of a company needs to tell the leadership team which activities are too risky to undertake during business operations. Which of the following risk management strategies does the board need to explain?",
  options: [
    "A. The company's risk assessment",
    "B. The company's risk acceptance",
    "C. The company's risk register",
    "D. The company's risk tolerance",
  ],
  correctAnswer: "D. The company's risk tolerance",
  explanation:
    "Risk tolerance defines the amount and type of risk an organization is willing to accept.",
},
{
  id: 212,
  text: "Which of the following attacks uses a website to collectively target a group of developers within an organization?",
  options: [
    "A. Typosquatting",
    "B. Watering hole",
    "C. Denial of service",
    "D. Credential replay",
  ],
  correctAnswer: "B. Watering hole",
  explanation:
    "A watering hole attack compromises a site frequently visited by a targeted group.",
},
{
  id: 213,
  text: "An employee receives a work phone. Instead of starting up with the normal operating system, the phone loads to a gaming platform using administrative credentials. Which of the following issues occurred?",
  options: [
    "A. Malicious update",
    "B. Misconfiguration",
    "C. Side loading",
    "D. Jailbreaking",
  ],
  correctAnswer: "A. Malicious update",
  explanation:
    "A malicious update replaces or modifies legitimate software with unauthorized software.",
},
{
  id: 214,
  text: "An administrator needs to perform server hardening before deployment. Which of the following steps should the administrator take? (Select two)",
  options: [
    "A. Disable default accounts",
    "B. Add the server to the asset inventory",
    "C. Remove unnecessary services",
    "D. Document default passwords",
    "E. Send server logs to the SIEM",
    "F. Join the server to the corporate domain",
  ],
  correctAnswers: [
    "A. Disable default accounts",
    "C. Remove unnecessary services",
  ],
  explanation:
    "Hardening focuses on reducing attack surface by disabling unnecessary accounts and services.",
},
{
  id: 215,
  text: "While conducting a business continuity tabletop exercise, the security team becomes concerned by potential impacts if a generator were to develop a fault during an extended outage. Which of the following is the team most likely to consider when conducting and planning infrastructure maintenance activities?",
  options: [
    "A. RPO",
    "B. ARO",
    "C. MTBF",
    "D. MTTR",
  ],
  correctAnswer: "C. MTBF",
  explanation:
    "Mean Time Between Failures (MTBF) measures expected reliability and helps plan maintenance schedules.",
},
{
  id: 216,
  text: "A company is required to use certified hardware when building networks. Which of the following best addresses the risks associated with procuring counterfeit hardware?",
  options: [
    "A. A thorough analysis of the supply chain",
    "B. A legally enforceable corporate acquisition policy",
    "C. A right to audit clause in vendor contracts and SOWs",
    "D. An in-depth penetration test of all suppliers and vendors",
  ],
  correctAnswer: "A. A thorough analysis of the supply chain",
  explanation:
    "Supply chain analysis helps verify hardware authenticity and identify counterfeit risks before procurement.",
},
],
ex10:[
  {
  id: 217,
  text: "Which of the following would best explain why a security analyst is running daily vulnerability scans on all corporate endpoints?",
  options: [
    "A. To find shadow IT cloud deployments",
    "B. To track the status of patching installations",
    "C. To continuously monitor hardware inventory",
    "D. To hunt for active attackers in the network",
  ],
  correctAnswer: "B. To track the status of patching installations",
  explanation:
    "Regular vulnerability scans help verify whether patches have been successfully applied and identify systems that remain vulnerable.",
},
{
  id: 218,
  text: "Which of the following would an organization most likely use to minimize the loss of data on a file server in the event data needs to be restored due to loss of the primary server?",
  options: [
    "A. Tokenization",
    "B. Obfuscation",
    "C. Monitoring",
    "D. Journaling",
  ],
  correctAnswer: "D. Journaling",
  explanation:
    "Journaling continuously records transactions, reducing potential data loss during restoration.",
},
{
  id: 219,
  text: "Which of the following architecture models ensures that critical systems are physically isolated on the network to prevent access from users with remote access privileges?",
  options: [
    "A. Segmentation",
    "B. Air-gapped",
    "C. Virtualized",
    "D. Serverless",
  ],
  correctAnswer: "B. Air-gapped",
  explanation:
    "Air-gapped systems are physically isolated from other networks, providing strong protection from remote access threats.",
},
{
  id: 220,
  text: "A security engineer needs to quickly identify a signature from a known malicious file. Which of the following analysis methods would the security engineer most likely use?",
  options: [
    "A. Network traffic",
    "B. Sandbox",
    "C. Static",
    "D. Package monitoring",
  ],
  correctAnswer: "C. Static",
  explanation:
    "Static analysis examines a file without executing it and can quickly identify hashes, signatures, and known indicators of compromise.",
},
{
  id: 221,
  text: "Which of the following sites offers immediate service restoration following a disaster?",
  options: [
    "A. Cloud-based",
    "B. Warm",
    "C. Hot",
    "D. Cold",
  ],
  correctAnswer: "C. Hot",
  explanation:
    "A hot site is fully operational and can take over services immediately after a disaster.",
},
{
  id: 222,
  text: "Which of the following describes a situation where a user is authorized before being authenticated?",
  options: [
    "A. Privilege escalation",
    "B. Tailgating",
    "C. Race condition",
    "D. Impersonation",
  ],
  correctAnswer: "C. Race condition",
  explanation:
    "A race condition can allow actions to occur out of sequence, potentially granting authorization before authentication is completed.",
},
{
  id: 223,
  text: "A security analyst must prevent remote users from accessing malicious URLs. The sites need to be checked inline for reputation, content, or categorization. Which of the following technologies will help secure the enterprise?",
  options: [
    "A. VPN",
    "B. SASE",
    "C. NGFW",
    "D. SD-WAN",
  ],
  correctAnswer: "B. SASE",
  explanation:
    "SASE combines networking and security services, including URL filtering, reputation checking, and secure web access.",
},
{
  id: 224,
  text: "A company wants to ensure that a mission-critical database should only be accessed from specific internal IP addresses. Which of the following should the company deploy to meet this requirement?",
  options: [
    "A. Web application firewall",
    "B. Network tap",
    "C. Jump server",
    "D. Intrusion prevention system",
  ],
  correctAnswer: "C. Jump server",
  explanation:
    "A jump server provides controlled access to critical systems and can restrict connections to approved sources.",
},
{
  id: 225,
  text: "A security engineer has been assigned to work on a request from outside counsel. The security engineer must provide all email correspondence within a specific date range. Which of the following actions should be taken first in response to the request?",
  options: [
    "A. Send litigation hold notifications to identify affected data",
    "B. Form a team to determine root cause analysis",
    "C. Establish the chain of custody",
    "D. Determine the type of preservation needed for evidence",
  ],
  correctAnswer: "A. Send litigation hold notifications to identify affected data",
  explanation:
    "A litigation hold preserves potentially relevant evidence and prevents its destruction during legal proceedings.",
},
{
  id: 226,
  text: "A Chief Security Officer signs off on a request to allow inbound SMB and RDP from the internet to a single VLAN. Which of the following is the most likely explanation for this activity?",
  options: [
    "A. The organization is preparing for a penetration test",
    "B. The company built a new file-sharing site",
    "C. The security team is integrating with an SASE platform",
    "D. The security team created a honeynet",
  ],
  correctAnswer: "D. The security team created a honeynet",
  explanation:
    "A honeynet intentionally exposes services to attract attackers and study malicious behavior.",
},
{
  id: 227,
  text: "A network security administrator must allow internet access for a specific application virtualization software. Which of the following should the administrator use to complete the task?",
  options: [
    "A. VDI",
    "B. NGFW",
    "C. VDE",
    "D. WAF",
  ],
  correctAnswer: "B. NGFW",
  explanation:
    "A next-generation firewall can identify applications and allow or restrict internet access based on application-level policies.",
},
{
  id: 228,
  text: "A company experiences a breach. The investigation reveals that the threat actor used a zero-day vulnerability to gain access and move laterally. Which of the following would best improve the company’s security posture and minimize the time to detect this type of incident?",
  options: [
    "A. NAC",
    "B. IDS",
    "C. DLP",
    "D. UBA",
  ],
  correctAnswer: "D. UBA",
  explanation:
    "User Behavior Analytics identifies unusual activity and lateral movement patterns that may indicate compromise, even when zero-days are involved.",
},
{
  id: 229,
  text: "Which of the following is used to calculate the impact to an organization per cybersecurity incident?",
  options: [
    "A. SLE",
    "B. ALE",
    "C. ARO",
    "D. SLA",
  ],
  correctAnswer: "A. SLE",
  explanation:
    "Single Loss Expectancy (SLE) estimates the financial impact of a single occurrence of a risk event.",
},
{
  id: 230,
  text: "Which of the following agreements defines response time, escalation points, and performance metrics?",
  options: [
    "A. SLA",
    "B. MOA",
    "C. BPA",
    "D. NDA",
  ],
  correctAnswer: "A. SLA",
  explanation:
    "A Service Level Agreement specifies performance expectations, response times, and escalation procedures.",
},
{
  id: 231,
  text: "A university uses two different cloud solutions for storing student data. Which of the following does this scenario represent?",
  options: [
    "A. Load balancer",
    "B. Parallel processing",
    "C. Platform diversity",
    "D. Clustering",
  ],
  correctAnswer: "C. Platform diversity",
  explanation:
    "Using multiple cloud platforms improves resilience and reduces reliance on a single provider.",
},
{
  id: 232,
  text: "Which of the following phases of the incident response process attempts to minimize disruption?",
  options: [
    "A. Recovery",
    "B. Containment",
    "C. Preparation",
    "D. Analysis",
  ],
  correctAnswer: "B. Containment",
  explanation:
    "Containment limits the spread and impact of an incident while preserving business operations.",
},
{
  id: 233,
  text: "Which of the following should an organization use to ensure that it can review the controls and performance of a service provider or vendor?",
  options: [
    "A. Service-level agreement",
    "B. Supply chain analysis",
    "C. Memorandum of agreement",
    "D. Right-to-audit clause",
  ],
  correctAnswer: "D. Right-to-audit clause",
  explanation:
    "A right-to-audit clause grants the organization authority to review a vendor's controls and compliance.",
},
{
  id: 234,
  text: "Which of the following would best ensure a controlled version release of a new software application?",
  options: [
    "A. Business continuity planning",
    "B. Quantified risk analysis",
    "C. Static code analysis",
    "D. Change management procedures",
  ],
  correctAnswer: "D. Change management procedures",
  explanation:
    "Change management governs software releases and ensures proper approval, testing, and documentation.",
},
{
  id: 235,
  text: "Which of the following makes Infrastructure as Code (IaC) a preferred security architecture over traditional infrastructure models?",
  options: [
    "A. Common attacks are less likely to be effective",
    "B. Configuration can be better managed and replicated",
    "C. Outsourcing to a third party with more expertise in network defense is possible",
    "D. Optimization can occur across a number of computing instances",
  ],
  correctAnswer: "B. Configuration can be better managed and replicated",
  explanation:
    "IaC provides consistent, repeatable, and auditable infrastructure configurations.",
},
{
  id: 236,
  text: "Which of the following best describes the motivation of a worker who steals proprietary data to sell to a competitor?",
  options: [
    "A. Espionage",
    "B. Data exfiltration",
    "C. Financial gain",
    "D. Blackmail",
  ],
  correctAnswer: "C. Financial gain",
  explanation:
    "The employee's motive is making money by selling the stolen information.",
},
],
ex11:[
  {
  id: 188,
  text: "The number of tickets the help desk has been receiving has increased recently due to numerous false-positive phishing reports. Which of the following would be best to help reduce the false positives?",
  options: [
    "A. Performing more phishing simulation campaigns",
    "B. Improving security awareness training",
    "C. Hiring more help desk staff",
    "D. Implementing an incident-reporting web page",
  ],
  correctAnswer: "B. Improving security awareness training",
  explanation:
    "Improved training helps users better distinguish legitimate emails from phishing attempts, reducing false-positive reports.",
},
{
  id: 189,
  text: "A security analyst created a fake account and saved the password in a non-readily accessible directory in a spreadsheet. An alert was also configured to notify the security team if the spreadsheet is opened. Which of the following best describes the deception method being deployed?",
  options: [
    "A. Honeypot",
    "B. Honey account",
    "C. Honeytoken",
    "D. Honeynet",
  ],
  correctAnswer: "C. Honeytoken",
  explanation:
    "A honeytoken is a fake digital asset designed to alert defenders when accessed.",
},
{
  id: 190,
  text: "Which of the following is a type of vulnerability that may result from outdated algorithms or keys?",
  options: [
    "A. Cryptographic",
    "B. Hash collision",
    "C. Buffer overflow",
    "D. Input validation",
  ],
  correctAnswer: "A. Cryptographic",
  explanation:
    "Weak or outdated cryptographic algorithms and keys create cryptographic vulnerabilities.",
},
{
  id: 191,
  text: "A security team installs an IPS on an organization’s network and needs to configure the system to detect and prevent specific network attacks. Which of the following settings should the team configure first within the IPS?",
  options: [
    "A. Allow list policies",
    "B. Packet inspection",
    "C. Logging and reporting",
    "D. Firewall rules",
  ],
  correctAnswer: "B. Packet inspection",
  explanation:
    "IPS devices rely on packet inspection to identify and block malicious traffic.",
},
{
  id: 192,
  text: "An administrator has configured a quarantine subnet for all guest devices that connect to the network. Which of the following would be best for the security team to configure on the MDM before allowing access to corporate resources?",
  options: [
    "A. Device fingerprinting",
    "B. NAC",
    "C. Compliance attestation",
    "D. 802.1X",
  ],
  correctAnswer: "C. Compliance attestation",
  explanation:
    "Compliance attestation ensures devices meet security requirements before gaining access.",
},
{
  id: 193,
  text: "A systems administrator wants to use a technical solution to explicitly define file permissions for the entire team. Which of the following should the administrator implement?",
  options: [
    "A. Monitoring",
    "B. HIPS",
    "C. Isolation",
    "D. ACL",
  ],
  correctAnswer: "D. ACL",
  explanation:
    "Access Control Lists explicitly define permissions for users and groups.",
},
{
  id: 194,
  text: "Which of the following is the most important element when defining effective security governance?",
  options: [
    "A. Discovering and documenting external considerations",
    "B. Developing procedures for employee onboarding and offboarding",
    "C. Assigning roles and responsibilities for owners, controllers, and custodians",
    "D. Defining and monitoring change management procedures",
  ],
  correctAnswer: "C. Assigning roles and responsibilities for owners, controllers, and custodians",
  explanation:
    "Governance depends on clearly defined accountability and responsibilities.",
},
{
  id: 195,
  text: "Which of the following prevents unauthorized modifications to internal processes, assets, and security controls?",
  options: [
    "A. Playbooks",
    "B. Change management",
    "C. Incident response",
    "D. Acceptable use policy",
  ],
  correctAnswer: "B. Change management",
  explanation:
    "Formal change management controls modifications to systems and processes.",
},
{
  id: 196,
  text: "A company that operates with most of its infrastructure in the cloud had its development environment breached. The attackers gained access via a public-facing development application and were able to pivot to the production environment. Which architecture change would best prevent this from occurring again?",
  options: [
    "A. Migrating the development environment to an on-premises environment",
    "B. Deploying firewalls in the company cloud account",
    "C. Moving each environment to a separate VPC in the company cloud account",
    "D. Implementing security groups restricting access between environments",
  ],
  correctAnswer: "C. Moving each environment to a separate VPC in the company cloud account",
  explanation:
    "Separate VPCs provide stronger isolation between development and production environments.",
},
{
  id: 197,
  text: "Which of the following is a benefit of launching a bug bounty program? (Select two)",
  options: [
    "A. Reduction in the number of zero-day vulnerabilities",
    "B. Quicker discovery of vulnerabilities",
    "C. Improved reputation for the organization",
    "D. Increased security awareness for the workforce",
    "E. Reduced cost of managing the program",
    "F. Improved patch management process",
  ],
  correctAnswers: [
    "B. Quicker discovery of vulnerabilities",
    "C. Improved reputation for the organization",
  ],
  explanation:
    "Bug bounty programs encourage researchers to identify vulnerabilities and can improve public trust.",
},
{
  id: 198,
  text: "A company is experiencing loss of availability due to excessive traffic to their front-end web servers. The company hires a digital forensics expert to investigate the incident. Which logs should be reviewed first?",
  options: [
    "A. Router",
    "B. Load balancer",
    "C. Switch",
    "D. Firewall",
  ],
  correctAnswer: "B. Load balancer",
  explanation:
    "Load balancer logs provide visibility into traffic distribution and excessive requests.",
},
{
  id: 199,
  text: "Which of the following data types best describes an AI tool developed by a company to automate the ticketing system under a specific contract?",
  options: [
    "A. Classified",
    "B. Regulated information",
    "C. Open source",
    "D. Intellectual property",
  ],
  correctAnswer: "D. Intellectual property",
  explanation:
    "Proprietary software created by a company is intellectual property.",
},
{
  id: 200,
  text: "A CISO wants to ensure users cannot navigate to known malicious domains and wants web traffic inspected for malicious activity. Which action should be taken?",
  options: [
    "A. Place the intrusion system into IPS mode and enforce secure protocols",
    "B. Deploy EDR and perform user behavior analytics",
    "C. Use DNS filtering and a centralized TLS proxy",
    "D. Deploy NAC and block malicious ports",
  ],
  correctAnswer: "C. Use DNS filtering and a centralized TLS proxy",
  explanation:
    "DNS filtering blocks malicious domains while TLS inspection analyzes encrypted traffic.",
},
{
  id: 201,
  text: "Which of the following is the most likely benefit of conducting an internal audit?",
  options: [
    "A. Reports are not formal and can be reassigned",
    "B. Findings are reported to shareholders",
    "C. Control gaps are identified for remediation",
    "D. The need for external audits is eliminated",
  ],
  correctAnswer: "C. Control gaps are identified for remediation",
  explanation:
    "Internal audits help organizations identify weaknesses before external audits.",
},
{
  id: 202,
  text: "Which of the following can automate vulnerability management?",
  options: [
    "A. CVE",
    "B. SCAP",
    "C. OSINT",
    "D. CVSS",
  ],
  correctAnswer: "B. SCAP",
  explanation:
    "SCAP automates vulnerability scanning, reporting, and compliance checking.",
},
{
  id: 203,
  text: "A company relies on open-source software libraries. Which vulnerability type would be most difficult to remediate?",
  options: [
    "A. SQL injection",
    "B. Buffer overflow",
    "C. Zero-day",
    "D. Cross-site scripting",
  ],
  correctAnswer: "C. Zero-day",
  explanation:
    "Zero-day vulnerabilities often lack available patches and mitigations.",
},
{
  id: 204,
  text: "A security manager wants to reduce the number of steps required to identify and contain basic threats. Which solution will help achieve this goal?",
  options: [
    "A. SOAR",
    "B. SIEM",
    "C. DMARC",
    "D. NIDS",
  ],
  correctAnswer: "A. SOAR",
  explanation:
    "SOAR automates incident detection, response, and remediation workflows.",
},
{
  id: 205,
  text: "A remote employee clicks a link containing a malicious file. Which solution would prevent this file from downloading?",
  options: [
    "A. DLP",
    "B. FIM",
    "C. NAC",
    "D. EDR",
  ],
  correctAnswer: "D. EDR",
  explanation:
    "EDR solutions can block or quarantine malicious files before execution.",
},
{
  id: 206,
  text: "An organization maintains a list of unauthorized domains. A security analyst observes successful attempts to reach a new suspicious domain. Which option can best prevent future access?",
  options: [
    "A. Assign user awareness training",
    "B. Modify the unauthorized content policy",
    "C. Deploy an allow list",
    "D. Update the proxy filters",
  ],
  correctAnswer: "D. Update the proxy filters",
  explanation:
    "Updating proxy filtering rules blocks newly identified malicious domains.",
},
{
  id: 207,
  text: "A legal department must maintain a backup from all devices that have been shredded and recycled by a third party. Which of the following best describes this requirement?",
  options: [
    "A. Data retention",
    "B. Certification",
    "C. Sanitization",
    "D. Destruction",
  ],
  correctAnswer: "A. Data retention",
  explanation:
    "Data retention policies dictate how long data must be preserved.",
},
{
  id: 208,
  text: "Which of the following can best be used to discover a company’s publicly available breach information?",
  options: [
    "A. OSINT",
    "B. SIEM",
    "C. CVE",
    "D. CVSS",
  ],
  correctAnswer: "A. OSINT",
  explanation:
    "Open-source intelligence gathers publicly available information, including breach data.",
},
{
  id: 209,
  text: "Which of the following is a prerequisite for a DLP solution?",
  options: [
    "A. Data destruction",
    "B. Data sanitization",
    "C. Data classification",
    "D. Data masking",
  ],
  correctAnswer: "C. Data classification",
  explanation:
    "DLP relies on classification labels to identify and protect sensitive data.",
},
{
  id: 210,
  text: "Which of the following best protects sensitive data in transit across a geographically dispersed infrastructure?",
  options: [
    "A. Encryption",
    "B. Masking",
    "C. Tokenization",
    "D. Obfuscation",
  ],
  correctAnswer: "A. Encryption",
  explanation:
    "Encryption protects data confidentiality while in transit.",
},
{
  id: 211,
  text: "Which of the following is the primary purpose of a service that tracks log-ins and time spent using the service?",
  options: [
    "A. Availability",
    "B. Accounting",
    "C. Authentication",
    "D. Authorization",
  ],
  correctAnswer: "B. Accounting",
  explanation:
    "Accounting tracks resource usage and user activity.",
},
{
  id: 212,
  text: "Which of the following is most likely to be used as a just-in-time reference document within a security operations center?",
  options: [
    "A. Change management policy",
    "B. Risk profile",
    "C. Playbook",
    "D. SIEM profile",
  ],
  correctAnswer: "C. Playbook",
  explanation:
    "Playbooks provide step-by-step guidance for responding to specific security events.",
},
{
  id: 213,
  text: "The help desk receives reports of slow systems, malware alerts, and devices out of compliance. Which mitigation technique should be considered first?",
  options: [
    "A. Patching",
    "B. Segmentation",
    "C. Monitoring",
    "D. Isolation",
  ],
  correctAnswer: "D. Isolation",
  explanation:
    "Potentially compromised systems should first be isolated to prevent further spread.",
},
{
  id: 214,
  text: "Which of the following is most closely associated with confidentiality?",
  options: [
    "A. NDA",
    "B. SOW",
    "C. MOU",
    "D. BPA",
  ],
  correctAnswer: "A. NDA",
  explanation:
    "Non-disclosure agreements protect confidential information.",
},
{
  id: 215,
  text: "A company is experiencing issues with employees leaving for competitors and taking customer contact information. Which tool will help prevent this?",
  options: [
    "A. FIM",
    "B. NAC",
    "C. IDS",
    "D. UBA",
  ],
  correctAnswer: "D. UBA",
  explanation:
    "User Behavior Analytics can identify abnormal access and data exfiltration patterns.",
},
{
  id: 216,
  text: "A security administrator receives multiple reports about the same suspicious email. What is the most likely reason the email continues to be delivered?",
  options: [
    "A. Employees are flagging legitimate emails as spam",
    "B. Information from reported emails is not being used to tune email filtering tools",
    "C. Employees are using shadow IT email solutions",
    "D. Employees are forwarding personal emails to company addresses",
  ],
  correctAnswer: "B. Information from reported emails is not being used to tune email filtering tools",
  explanation:
    "Reported malicious emails should be used to improve filtering and detection capabilities.",
},
{
  id: 217,
  text: "Which data recovery strategy will result in quick recovery at relatively low cost?",
  options: [
    "A. Hot",
    "B. Cold",
    "C. Manual",
    "D. Warm",
  ],
  correctAnswer: "D. Warm",
  explanation:
    "Warm sites balance recovery speed and cost better than hot sites.",
},
{
  id: 218,
  text: "Which technology can achieve microsegmentation?",
  options: [
    "A. Next-generation firewalls",
    "B. Software-defined networking",
    "C. Embedded systems",
    "D. Air-gapped",
  ],
  correctAnswer: "B. Software-defined networking",
  explanation:
    "SDN enables fine-grained network segmentation and microsegmentation.",
},
{
  id: 219,
  text: "Which security control would best guard a payroll system against insider manipulation threats?",
  options: [
    "A. Compensating",
    "B. Deterrent",
    "C. Detective",
    "D. Corrective",
  ],
  correctAnswer: "C. Detective",
  explanation:
    "Detective controls identify unauthorized changes and suspicious insider activity.",
},
{
  id: 220,
  text: "Which of the following is a component of a risk register?",
  options: [
    "A. Key risk indicators",
    "B. Continuous risk assessment",
    "C. Risk appetite",
    "D. Risk culture",
  ],
  correctAnswer: "A. Key risk indicators",
  explanation:
    "Risk registers commonly include KRIs, risk owners, likelihood, impact, and mitigation plans.",
},
],
ex12:[
  {
  id: 221,
  text: "A company’s antivirus blocks malware but generates false positives, wasting investigation time. Which solution should replace the antivirus?",
  options: [
    "A. SIEM",
    "B. EDR",
    "C. DLP",
    "D. IDS",
  ],
  correctAnswer: "B. EDR",
  explanation:
    "Endpoint Detection and Response (EDR) provides more advanced threat detection, behavioral analysis, and response capabilities than traditional antivirus solutions.",
},
{
  id: 222,
  text: "Which of the following would a security analyst need to consider when prioritizing remediation efforts against known vulnerabilities?",
  options: [
    "A. The impact of reporting to the executive management team",
    "B. The overall organizational risk tolerance",
    "C. Information gathered from open sources",
    "D. The source of the reported risk",
  ],
  correctAnswer: "B. The overall organizational risk tolerance",
  explanation:
    "Risk tolerance helps determine which vulnerabilities require immediate remediation and which risks can be accepted.",
},
{
  id: 223,
  text: "A company performs a risk assessment on the information security program each year. Which of the following best describes this risk assessment?",
  options: [
    "A. Recurring",
    "B. Ad hoc",
    "C. One time",
    "D. Continuous",
  ],
  correctAnswer: "A. Recurring",
  explanation:
    "A recurring assessment is performed at regular intervals, such as annually.",
},
{
  id: 224,
  text: "A security team purchases a tool for cloud security posture management but is overwhelmed by the number of misconfigurations detected. Which of the following should the team configure to establish workflows for cloud resource security?",
  options: [
    "A. CASB",
    "B. IAM",
    "C. SOAR",
    "D. XDR",
  ],
  correctAnswer: "C. SOAR",
  explanation:
    "SOAR automates workflows, prioritization, and response actions for security findings.",
},
{
  id: 225,
  text: "Which of the following outlines the configuration, maintenance, and security roles between a cloud service provider and the customer?",
  options: [
    "A. Service-level agreement",
    "B. Responsibility matrix",
    "C. Memorandum of understanding",
    "D. Non-disclosure agreement",
  ],
  correctAnswer: "B. Responsibility matrix",
  explanation:
    "A responsibility matrix defines which security and operational tasks belong to the provider and the customer.",
},
{
  id: 226,
  text: "Which of the following would be the best way to test resiliency in the event of a primary power failure?",
  options: [
    "A. Parallel processing",
    "B. Tabletop exercise",
    "C. Simulation testing",
    "D. Production failover",
  ],
  correctAnswer: "D. Production failover",
  explanation:
    "Production failover testing provides the most realistic validation of resilience during a power outage.",
},
{
  id: 227,
  text: "Which of the following vulnerabilities would likely be mitigated by setting up an MDM platform?",
  options: [
    "A. TPM",
    "B. Buffer overflow",
    "C. Jailbreaking",
    "D. SQL injection",
  ],
  correctAnswer: "C. Jailbreaking",
  explanation:
    "MDM solutions can detect, restrict, and remediate jailbroken or rooted devices.",
},
{
  id: 228,
  text: "A security manager needs an automated solution that will take immediate action to protect an organization against inbound malicious traffic. Which of the following is the best solution?",
  options: [
    "A. UEM",
    "B. IPS",
    "C. WAF",
    "D. VPN",
  ],
  correctAnswer: "B. IPS",
  explanation:
    "An Intrusion Prevention System automatically detects and blocks malicious traffic in real time.",
},
{
  id: 229,
  text: "An organization recently decided to implement SSO. The requirements are to use access tokens and focus on application authorization rather than user authentication. Which of the following solutions would most likely be configured?",
  options: [
    "A. LDAP",
    "B. Federation",
    "C. SAML",
    "D. OAuth",
  ],
  correctAnswer: "D. OAuth",
  explanation:
    "OAuth uses access tokens and is primarily designed for authorization rather than authentication.",
},
{
  id: 230,
  text: "An IT administrator needs to ensure data retention standards are implemented on an enterprise application. Which of the following describes the administrator's role?",
  options: [
    "A. Processor",
    "B. Custodian",
    "C. Privacy officer",
    "D. Owner",
  ],
  correctAnswer: "B. Custodian",
  explanation:
    "Custodians are responsible for implementing and maintaining data handling requirements established by data owners.",
},
{
  id: 231,
  text: "A store is setting up wireless access for employees. Management wants to limit the number of access points while ensuring full coverage. Which of the following tools will help management determine the number of access points needed?",
  options: [
    "A. Signal locator",
    "B. WPA3",
    "C. Heat map",
    "D. Site survey",
  ],
  correctAnswer: "D. Site survey",
  explanation:
    "A site survey evaluates the environment and determines optimal access point placement and quantity.",
},
{
  id: 232,
  text: "An administrator is creating domain profiles for employees and wants to assign permissions based on user roles and departments. Which of the following would fulfill this requirement?",
  options: [
    "A. Resource provisioning",
    "B. User provisioning",
    "C. Security groups",
    "D. Enforcing baselines",
  ],
  correctAnswer: "C. Security groups",
  explanation:
    "Security groups allow permissions to be assigned according to job role and department.",
},
{
  id: 233,
  text: "Which of the following describes an agent-based application that detects and blocks malicious behavior on enterprise systems while disconnected from the corporate network?",
  options: [
    "A. Endpoint protection",
    "B. System patching",
    "C. HIDS",
    "D. NGFW",
  ],
  correctAnswer: "A. Endpoint protection",
  explanation:
    "Endpoint protection platforms can detect and block malicious activity directly on the device, even when offline.",
},
{
  id: 234,
  text: "Which of the following is a risk of conducting a vulnerability assessment?",
  options: [
    "A. A disruption of business operations",
    "B. Unauthorized access to the system",
    "C. Reports of false positives",
    "D. Finding security gaps in the system",
  ],
  correctAnswer: "C. Reports of false positives",
  explanation:
    "Vulnerability scanners can incorrectly identify vulnerabilities, resulting in false positives.",
},
{
  id: 235,
  text: "A red-team provider tailgates into an organization's facility. Which of the following has occurred?",
  options: [
    "A. Insider threat",
    "B. Brute-force attack",
    "C. Physical penetration test",
    "D. Active reconnaissance",
  ],
  correctAnswer: "C. Physical penetration test",
  explanation:
    "Tailgating is a physical security testing technique commonly used during penetration tests.",
},
{
  id: 236,
  text: "A systems administrator is setting up a solution to provide a secure zone, enforce company-wide access control, and reduce threats. Which of the following is being implemented?",
  options: [
    "A. Zero Trust",
    "B. AAA",
    "C. Non-repudiation",
    "D. CIA",
  ],
  correctAnswer: "A. Zero Trust",
  explanation:
    "Zero Trust enforces strict verification and access control while minimizing trust assumptions.",
},
{
  id: 237,
  text: "A network administrator deploys an FDE solution on all end-user workstations. Which of the following data protection strategies does this describe?",
  options: [
    "A. Masking",
    "B. Data in transit",
    "C. Obfuscation",
    "D. Data at rest",
    "E. Data sovereignty",
  ],
  correctAnswer: "D. Data at rest",
  explanation:
    "Full Disk Encryption protects data stored on devices, also known as data at rest.",
},
{
  id: 238,
  text: "An administrator must secure several end-of-life SCADA devices in a manufacturing facility on a limited budget. Which of the following should the security administrator do to best secure these devices?",
  options: [
    "A. Segment the SCADA devices to their own subnet.",
    "B. Add the SCADA devices to a network monitoring tool.",
    "C. Apply security patches to the SCADA devices.",
    "D. Block internet access to the SCADA devices.",
  ],
  correctAnswer: "A. Segment the SCADA devices to their own subnet.",
  explanation:
    "Network segmentation is an effective compensating control for unsupported industrial systems.",
},
{
  id: 239,
  text: "The security team notices that the Always On VPN solution sometimes fails to connect. This leaves remote users unprotected because they cannot connect to the on-premises web proxy. Which of the following changes will best provide web protection in this scenario?",
  options: [
    "A. Implement network access control.",
    "B. Configure the local gateway to point to the VPN.",
    "C. Create a public NAT to the on-premises proxy.",
    "D. Install a host-based content filtering solution.",
  ],
  correctAnswer: "D. Install a host-based content filtering solution.",
  explanation:
    "Host-based content filtering provides protection even when VPN connectivity is unavailable.",
},
{
  id: 240,
  text: "A company is changing its mobile device policy. The company requires company-owned devices, strong security hardening, reduced risk, full compatibility with company resources, and prohibition of personal use. Which of the following would best meet these requirements?",
  options: [
    "A. BYOD",
    "B. CYOD",
    "C. COPE",
    "D. COBO",
  ],
  correctAnswer: "D. COBO",
  explanation:
    "Corporate-Owned, Business-Only (COBO) devices prohibit personal use and provide maximum organizational control.",
},
{
  id: 241,
  text: "Which of the following threat actors would most likely target an organization by using a logic bomb within an internally-developed application?",
  options: [
    "A. Nation-state",
    "B. Trusted insider",
    "C. Organized crime group",
    "D. Hacktivist",
  ],
  correctAnswer: "B. Trusted insider",
  explanation:
    "A trusted insider is more likely to have the access needed to insert a logic bomb into internal software.",
},
{
  id: 242,
  text: "A security analyst is investigating an application server and discovers that software on the server is behaving abnormally. The software normally runs batch jobs locally and does not generate traffic, but the process is now generating outbound traffic over random high ports. Which vulnerability has likely been exploited?",
  options: [
    "A. Memory injection",
    "B. Race condition",
    "C. Side loading",
    "D. SQL injection",
  ],
  correctAnswer: "A. Memory injection",
  explanation:
    "Memory injection can cause legitimate processes to execute malicious code and establish outbound communications.",
},
{
  id: 243,
  text: "Which of the following security concepts is being followed when implementing a product that offers protection against DDoS attacks?",
  options: [
    "A. Availability",
    "B. Non-repudiation",
    "C. Integrity",
    "D. Confidentiality",
  ],
  correctAnswer: "A. Availability",
  explanation:
    "DDoS protection helps ensure systems remain accessible and available to legitimate users.",
},
{
  id: 244,
  text: "Which of the following allows for the attribution of messages to individuals?",
  options: [
    "A. Adaptive identity",
    "B. Non-repudiation",
    "C. Authentication",
    "D. Access logs",
  ],
  correctAnswer: "B. Non-repudiation",
  explanation:
    "Non-repudiation prevents individuals from denying authorship or transmission of a message.",
},
{
  id: 245,
  text: "For which of the following reasons would a systems administrator leverage a 3DES hash from an installer file on a vendor website?",
  options: [
    "A. To test the integrity of the file",
    "B. To validate the authenticity of the file",
    "C. To activate the license for the file",
    "D. To calculate the checksum of the file",
  ],
  correctAnswer: "A. To test the integrity of the file",
  explanation:
    "Comparing hash values verifies that a downloaded file has not been altered.",
},
{
  id: 246,
  text: "Employees in R&D receive extensive training to protect company data. Which type of data are they most likely handling daily?",
  options: [
    "A. Encrypted",
    "B. Intellectual property",
    "C. Critical",
    "D. Data in transit",
  ],
  correctAnswer: "B. Intellectual property",
  explanation:
    "Research and Development teams frequently work with proprietary designs, formulas, and inventions.",
},
{
  id: 247,
  text: "Which document would most likely convey responsibilities for operating systems and software within an organization?",
  options: [
    "A. Business continuity plan",
    "B. Change management procedure",
    "C. Acceptable use policy",
    "D. Software development life cycle policy",
  ],
  correctAnswer: "C. Acceptable use policy",
  explanation:
    "An Acceptable Use Policy outlines user responsibilities regarding organizational systems, software, and resources.",
},
]

};
