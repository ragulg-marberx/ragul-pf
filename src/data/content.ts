export const profile = {
  name: "Ragul G",
  wordmark: "RAGUL G.",
  role: "Junior Cloud Engineer",
  label: "Cloud Engineer | AWS | DevOps",
  location: "Coimbatore, Tamil Nadu, India",
  email: "vithickragul@gmail.com",
  phoneDisplay: "+91 9360516304",
  phoneHref: "tel:+919360516304",
  linkedin: "https://www.linkedin.com/in/ragul-g-b7a18925a",
  resumePath: "/resume/Ragul_G_Junior_Cloud_Engineer_Resume.pdf",
  resumeFile: "Ragul_G_Junior_Cloud_Engineer_Resume.pdf",
} as const

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const

export const heroTech = [
  "AWS",
  "Linux",
  "Cloud Networking",
  "IAM",
  "Docker",
  "Terraform",
] as const

export type SkillLevel = "Hands-on" | "Basic"

export type Skill = {
  name: string
  level: SkillLevel
  detail: string
}

export type SkillGroup = {
  id: string
  title: string
  summary: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: "aws",
    title: "AWS & Cloud",
    summary: "Hands-on AWS and networking work supporting cloud deployments and the environment around them.",
    skills: [
      {
        name: "AWS",
        level: "Hands-on",
        detail: "Hands-on experience supporting AWS deployment and ongoing environment maintenance.",
      },
      {
        name: "VPC",
        level: "Hands-on",
        detail: "Worked with VPC layout as part of the cloud network.",
      },
      {
        name: "Subnets",
        level: "Hands-on",
        detail: "Worked with subnets inside that cloud network.",
      },
      {
        name: "Security Groups",
        level: "Hands-on",
        detail: "Used security groups to control traffic to the environment.",
      },
      {
        name: "Routing",
        level: "Hands-on",
        detail: "Worked with routing while supporting cloud networking.",
      },
    ],
  },
  {
    id: "security",
    title: "Cloud Security",
    summary: "IAM practice centered on least privilege, plus foundational OIDC for CI/CD access.",
    skills: [
      {
        name: "IAM Users",
        level: "Hands-on",
        detail: "Working knowledge of IAM users for identity and access.",
      },
      {
        name: "IAM Roles",
        level: "Hands-on",
        detail: "Working knowledge of IAM roles for granting scoped access.",
      },
      {
        name: "IAM Policies",
        level: "Hands-on",
        detail: "Applied policy-based permissions during day-to-day access control.",
      },
      {
        name: "Least Privilege",
        level: "Hands-on",
        detail: "Keep access limited to what a person or workflow actually needs.",
      },
      {
        name: "OIDC (Basic)",
        level: "Basic",
        detail:
          "Foundational understanding of OpenID Connect for secure CI/CD access. Not an advanced identity design practice.",
      },
    ],
  },
  {
    id: "linux",
    title: "Linux",
    summary: "Hands-on server operations: maintenance, administration, and troubleshooting.",
    skills: [
      {
        name: "Linux Administration",
        level: "Hands-on",
        detail: "Hands-on administration of Linux servers supporting the cloud environment.",
      },
      {
        name: "Server Maintenance",
        level: "Hands-on",
        detail: "Supported ongoing upkeep of the Linux servers in the AWS environment.",
      },
      {
        name: "Troubleshooting",
        level: "Hands-on",
        detail: "Diagnosed server and connectivity issues during deployment support.",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    summary:
      "Git-based delivery support, with Docker, Kubernetes/EKS, and Terraform practiced at a basic level.",
    skills: [
      {
        name: "Git",
        level: "Hands-on",
        detail: "Use Git for version control and keep credentials out of repositories.",
      },
      {
        name: "GitHub",
        level: "Hands-on",
        detail: "Use GitHub as part of a Git-based workflow.",
      },
      {
        name: "CI/CD Concepts",
        level: "Basic",
        detail:
          "Supported CI/CD workflows with a foundational understanding of how a change moves toward an environment.",
      },
      {
        name: "Docker (Basic)",
        level: "Basic",
        detail: "Basic container practice. Not an advanced Docker workflow.",
      },
      {
        name: "Kubernetes / EKS (Basic)",
        level: "Basic",
        detail: "Basic practice with Kubernetes and Amazon EKS. Not a production cluster ownership claim.",
      },
      {
        name: "Terraform (Basic)",
        level: "Basic",
        detail: "Basic practice describing infrastructure with Terraform. Not an advanced IaC claim.",
      },
    ],
  },
]

export type MapNode = {
  id: string
  label: string
  x: number
  y: number
  accent?: boolean
  detail: string
}

export const aboutNodes: MapNode[] = [
  {
    id: "cloud",
    label: "Cloud",
    x: 50,
    y: 50,
    accent: true,
    detail: "AWS is where I support cloud infrastructure, deployment, and server maintenance.",
  },
  {
    id: "linux",
    label: "Linux",
    x: 20,
    y: 24,
    detail: "I handle Linux server maintenance and troubleshooting.",
  },
  {
    id: "network",
    label: "Network",
    x: 80,
    y: 24,
    detail: "I work with VPCs, subnets, security groups, and routing.",
  },
  {
    id: "iam",
    label: "IAM",
    x: 20,
    y: 76,
    detail: "I apply least-privilege IAM for users, roles, and policies.",
  },
  {
    id: "delivery",
    label: "Delivery",
    x: 80,
    y: 76,
    detail:
      "I support Git workflows and CI/CD concepts, and I practice Docker, EKS, and Terraform at a basic level.",
  },
]

export const aboutLinks: Array<[string, string]> = [
  ["cloud", "linux"],
  ["cloud", "network"],
  ["cloud", "iam"],
  ["cloud", "delivery"],
  ["linux", "network"],
  ["iam", "delivery"],
]

export const heroNodes: MapNode[] = [
  {
    id: "cloud",
    label: "Cloud",
    x: 50,
    y: 50,
    accent: true,
    detail: "A visual center for the infrastructure study.",
  },
  { id: "iam", label: "IAM", x: 50, y: 16, detail: "Access" },
  { id: "network", label: "Network", x: 80, y: 32, detail: "Paths" },
  { id: "security", label: "Security", x: 20, y: 32, detail: "Identity" },
  { id: "compute", label: "Compute", x: 78, y: 72, detail: "Servers" },
  { id: "deploy", label: "Deploy", x: 22, y: 72, detail: "Delivery" },
]

export const heroLinks: Array<[string, string]> = [
  ["cloud", "iam"],
  ["cloud", "network"],
  ["cloud", "security"],
  ["cloud", "compute"],
  ["cloud", "deploy"],
  ["network", "compute"],
  ["security", "deploy"],
]

export type Experience = {
  company: string
  role: string
  period: string
  dateTime: string
  kind: string
  current: boolean
  points: string[]
}

export const experiences: Experience[] = [
  {
    company: "Marbex Technology",
    role: "Junior Cloud Engineer",
    period: "June 2026 – Present",
    dateTime: "2026-06",
    kind: "Current role",
    current: true,
    points: [
      "Supported AWS deployment and ongoing cloud environment maintenance.",
      "Worked with VPC, subnets, security groups, and routing.",
      "Performed Linux server operations and troubleshooting.",
      "Applied IAM least-privilege practices.",
      "Learned OIDC fundamentals for secure CI/CD access.",
      "Followed Git security practices to prevent credential leaks.",
      "Supported CI/CD workflows.",
      "Practiced Docker and Kubernetes/EKS fundamentals.",
    ],
  },
]

export const architectureNodes: MapNode[] = [
  {
    id: "iam",
    label: "IAM",
    x: 50,
    y: 14,
    detail: "Applied IAM with least-privilege practices for access to the environment.",
  },
  {
    id: "vpc",
    label: "VPC",
    x: 50,
    y: 32,
    detail: "Worked with the VPC around the cloud environment.",
  },
  {
    id: "subnets",
    label: "Subnets",
    x: 20,
    y: 52,
    detail: "Worked with subnets as part of the cloud network layout.",
  },
  {
    id: "routing",
    label: "Routing",
    x: 50,
    y: 56,
    detail: "Worked with routing while supporting cloud networking.",
  },
  {
    id: "sg",
    label: "Security groups",
    x: 80,
    y: 52,
    detail: "Used security groups while managing which traffic could reach the servers.",
  },
  {
    id: "linux",
    label: "Linux server",
    x: 50,
    y: 74,
    detail: "Performed Linux server operations, maintenance, and troubleshooting.",
  },
  {
    id: "web",
    label: "Workload",
    x: 50,
    y: 90,
    accent: true,
    detail: "Supported deployment and maintenance of the workload running in AWS.",
  },
]

export const architectureLinks: Array<[string, string]> = [
  ["iam", "vpc"],
  ["vpc", "subnets"],
  ["vpc", "routing"],
  ["vpc", "sg"],
  ["subnets", "linux"],
  ["routing", "linux"],
  ["sg", "linux"],
  ["linux", "web"],
]

export const projects = [
  {
    id: "aws-deployment",
    index: "01",
    title: "AWS Cloud Deployment",
    featured: true,
    category: "Cloud Infrastructure | AWS | Linux | Networking | IAM",
    summary:
      "Supported deployment and server maintenance in an AWS environment. Applied Linux, cloud networking, troubleshooting, and secure IAM access practices.",
    badges: ["AWS", "Linux", "VPC", "Subnets", "Security Groups", "Routing", "IAM"],
    note: "Only the infrastructure I actually worked with. This is not a full production architecture.",
  },
] as const

export const concepts: MapNode[] = [
  {
    id: "cloud",
    label: "Cloud",
    x: 50,
    y: 50,
    accent: true,
    detail:
      "Cloud computing provides compute, networking, and related services on demand. AWS is the platform I work with while supporting infrastructure and server maintenance.",
  },
  {
    id: "network",
    label: "Network",
    x: 50,
    y: 16,
    detail:
      "Cloud networking decides where traffic can go. The pieces I have worked with are VPCs, subnets, routing, and security groups.",
  },
  {
    id: "security",
    label: "Security",
    x: 16,
    y: 50,
    detail:
      "Identity controls cloud access. I use IAM users, roles, and policies with least privilege, and I am learning OIDC so a pipeline can assume a role without long-lived keys.",
  },
  {
    id: "compute",
    label: "Compute",
    x: 84,
    y: 50,
    detail:
      "Compute is where the workload runs. My hands-on work is Linux server maintenance, operations, and troubleshooting.",
  },
  {
    id: "deployment",
    label: "Deployment",
    x: 50,
    y: 84,
    detail:
      "Deployment is how a change reaches a running environment. I support Git-based workflows and CI/CD concepts, and I practice Docker, Kubernetes/EKS, and Terraform at a basic level.",
  },
]

export const conceptLinks: Array<[string, string]> = [
  ["cloud", "network"],
  ["cloud", "security"],
  ["cloud", "compute"],
  ["cloud", "deployment"],
  ["network", "security"],
  ["network", "compute"],
  ["security", "deployment"],
  ["compute", "deployment"],
]

export const facts = [
  { label: "Role", value: "Junior Cloud Engineer" },
  { label: "Focus", value: "AWS, Linux, networking, IAM" },
  { label: "Based in", value: "Coimbatore, Tamil Nadu" },
  { label: "Email", value: "vithickragul@gmail.com" },
] as const
