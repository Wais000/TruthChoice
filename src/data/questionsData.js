// questionData.js

export const questionData = {
  // Questions from number 1 to 60
  exam1: [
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

  exam2: [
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
  exam3: [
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
  exam4: [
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
]
};
