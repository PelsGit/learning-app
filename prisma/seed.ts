/**
 * Stage-1 seed: AZ-900 Microsoft Certified: Azure Fundamentals.
 *
 * Content is paraphrased from public Microsoft Learn study-guide structure
 * (https://learn.microsoft.com/credentials/certifications/azure-fundamentals/).
 * Lesson bodies are original summaries, NOT copied from Microsoft Learn.
 * Each lesson links to the official Microsoft Learn module for full reading.
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const MOCK_USER_ID = "00000000-0000-0000-0000-000000000001";

type SeedChoice = { label: string; isCorrect?: boolean };
type SeedQuestion = { prompt: string; explanation: string; choices: SeedChoice[] };
type SeedLesson = { slug: string; title: string; bodyHtml: string };
type SeedModule = {
  slug: string;
  title: string;
  summary: string;
  lessons: SeedLesson[];
  questions: SeedQuestion[];
};

const modules: SeedModule[] = [
  {
    slug: "cloud-concepts",
    title: "Describe cloud concepts",
    summary:
      "High-level concepts: cloud computing, benefits, service models, and shared responsibility.",
    lessons: [
      {
        slug: "what-is-cloud-computing",
        title: "What is cloud computing?",
        bodyHtml: `
<p>Cloud computing is the on-demand delivery of computing resources — servers, storage, databases, networking, and software — over the internet, with pay-as-you-go pricing.</p>
<h3>Why organisations adopt the cloud</h3>
<ul>
  <li><strong>Elasticity</strong> — scale up or down to meet demand.</li>
  <li><strong>Reliability</strong> — redundant infrastructure across regions.</li>
  <li><strong>Cost model</strong> — shift from capital expenditure (CapEx) to operational expenditure (OpEx).</li>
  <li><strong>Global reach</strong> — deploy close to end users.</li>
</ul>
<p>Learn more on <a href="https://learn.microsoft.com/training/modules/describe-cloud-compute/" target="_blank" rel="noopener noreferrer">Microsoft Learn</a>.</p>`,
      },
      {
        slug: "shared-responsibility",
        title: "Shared-responsibility model",
        bodyHtml: `
<p>In the <strong>shared-responsibility model</strong> the cloud provider and the customer each own a portion of the stack.</p>
<ul>
  <li><strong>Provider always owns:</strong> physical hosts, physical network, physical datacenter.</li>
  <li><strong>Customer always owns:</strong> information &amp; data, devices, accounts &amp; identities.</li>
  <li><strong>Varies by service model:</strong> OS, network controls, applications.</li>
</ul>
<p>Moving from IaaS → PaaS → SaaS shifts more responsibility to the provider.</p>`,
      },
      {
        slug: "cloud-models",
        title: "Public, private, and hybrid clouds",
        bodyHtml: `
<p>Three common deployment models:</p>
<ul>
  <li><strong>Public cloud</strong> — resources owned by a third party and shared across customers.</li>
  <li><strong>Private cloud</strong> — dedicated to a single organisation; higher control, higher cost.</li>
  <li><strong>Hybrid cloud</strong> — combines public and private, often connected by a secure network.</li>
</ul>`,
      },
    ],
    questions: [
      {
        prompt:
          "Which cloud-computing characteristic describes the ability to quickly scale resources up or down as demand changes?",
        explanation:
          "Elasticity is the ability to scale resources (up or down, out or in) automatically based on demand.",
        choices: [
          { label: "High availability" },
          { label: "Elasticity", isCorrect: true },
          { label: "Fault tolerance" },
          { label: "Governance" },
        ],
      },
      {
        prompt:
          "In the shared-responsibility model, which responsibility ALWAYS remains with the customer, regardless of service model?",
        explanation:
          "Information & data, devices, and accounts & identities always remain the customer's responsibility.",
        choices: [
          { label: "Physical datacenter security" },
          { label: "Physical network" },
          { label: "Information and data", isCorrect: true },
          { label: "Hypervisor patching" },
        ],
      },
    ],
  },
  {
    slug: "azure-architecture",
    title: "Describe Azure architecture and services",
    summary:
      "Core architectural components of Azure — regions, availability zones, resource groups, and subscriptions.",
    lessons: [
      {
        slug: "regions-and-zones",
        title: "Regions, region pairs, and availability zones",
        bodyHtml: `
<p>Azure is organised into <strong>regions</strong> (geographic areas containing one or more datacenters).</p>
<ul>
  <li><strong>Availability zones</strong> — physically separate datacenters within a region. Deploy across zones for resilience.</li>
  <li><strong>Region pairs</strong> — each region is paired with another for cross-region replication and disaster recovery.</li>
  <li><strong>Sovereign regions</strong> — isolated regions for specific compliance needs (e.g. Azure Government).</li>
</ul>`,
      },
      {
        slug: "management-hierarchy",
        title: "Management groups, subscriptions, and resource groups",
        bodyHtml: `
<p>The Azure management hierarchy, from top to bottom:</p>
<ul>
  <li><strong>Management groups</strong> — organise multiple subscriptions.</li>
  <li><strong>Subscriptions</strong> — billing and access boundary.</li>
  <li><strong>Resource groups</strong> — logical container for resources with the same lifecycle.</li>
  <li><strong>Resources</strong> — VMs, storage accounts, databases, etc.</li>
</ul>`,
      },
    ],
    questions: [
      {
        prompt:
          "Which Azure scope is used to organise multiple subscriptions under a single policy or RBAC assignment?",
        explanation:
          "Management groups sit above subscriptions and allow you to apply governance consistently.",
        choices: [
          { label: "Resource group" },
          { label: "Management group", isCorrect: true },
          { label: "Availability zone" },
          { label: "Region pair" },
        ],
      },
    ],
  },
  {
    slug: "azure-compute-networking",
    title: "Azure compute and networking services",
    summary: "Virtual machines, containers, app services, and core networking.",
    lessons: [
      {
        slug: "compute-options",
        title: "Compute options",
        bodyHtml: `
<p>Common Azure compute services:</p>
<ul>
  <li><strong>Virtual Machines</strong> — IaaS, full control over the OS.</li>
  <li><strong>Azure App Service</strong> — PaaS for web apps and APIs.</li>
  <li><strong>Azure Container Apps / AKS</strong> — run containerised workloads.</li>
  <li><strong>Azure Functions</strong> — serverless, event-driven compute.</li>
</ul>`,
      },
      {
        slug: "networking-basics",
        title: "Networking basics",
        bodyHtml: `
<p>Core networking concepts:</p>
<ul>
  <li><strong>Virtual Network (VNet)</strong> — private network in Azure.</li>
  <li><strong>Subnets</strong> — segment a VNet.</li>
  <li><strong>Network Security Groups (NSGs)</strong> — filter traffic with allow/deny rules.</li>
  <li><strong>Peering</strong> — connect two VNets privately.</li>
</ul>`,
      },
    ],
    questions: [
      {
        prompt:
          "You need event-driven code that runs only when a message arrives on a queue. Which service fits best?",
        explanation:
          "Azure Functions is a serverless, event-driven compute service that scales to zero when idle.",
        choices: [
          { label: "Azure Virtual Machines" },
          { label: "Azure App Service" },
          { label: "Azure Functions", isCorrect: true },
          { label: "Azure Kubernetes Service" },
        ],
      },
    ],
  },
  {
    slug: "azure-storage",
    title: "Azure storage services",
    summary: "Blob, Files, Queues, Tables, and Disks — what to choose when.",
    lessons: [
      {
        slug: "storage-services",
        title: "Storage services overview",
        bodyHtml: `
<p>Azure Storage offers four primary services:</p>
<ul>
  <li><strong>Blob</strong> — unstructured object data (images, video, backups).</li>
  <li><strong>File</strong> — SMB / NFS file shares.</li>
  <li><strong>Queue</strong> — reliable messaging between components.</li>
  <li><strong>Table</strong> — NoSQL key-value store (superseded by Azure Cosmos DB table API for most new work).</li>
</ul>
<p>Disks for VMs are a separate managed-disk service.</p>`,
      },
    ],
    questions: [
      {
        prompt:
          "Which Azure storage service is best suited for storing large amounts of unstructured data such as images and videos?",
        explanation:
          "Blob storage is designed for massive amounts of unstructured data.",
        choices: [
          { label: "Azure Files" },
          { label: "Azure Queue storage" },
          { label: "Azure Blob storage", isCorrect: true },
          { label: "Azure Table storage" },
        ],
      },
    ],
  },
  {
    slug: "identity-governance",
    title: "Identity, access, and governance",
    summary:
      "Microsoft Entra ID, role-based access control, Azure Policy, and cost management basics.",
    lessons: [
      {
        slug: "entra-id",
        title: "Microsoft Entra ID",
        bodyHtml: `
<p><strong>Microsoft Entra ID</strong> (formerly Azure Active Directory) is Azure's cloud-based identity and access management service.</p>
<ul>
  <li>Provides single sign-on (SSO) across thousands of SaaS apps.</li>
  <li>Supports multi-factor authentication (MFA) and conditional access.</li>
  <li>Is not a replacement for on-premises Active Directory, but integrates with it.</li>
</ul>`,
      },
      {
        slug: "rbac-and-policy",
        title: "RBAC and Azure Policy",
        bodyHtml: `
<ul>
  <li><strong>Role-based access control (RBAC)</strong> — grants <em>who</em> can do <em>what</em> on <em>which</em> resources.</li>
  <li><strong>Azure Policy</strong> — enforces organisational rules (e.g. allowed regions, required tags).</li>
  <li><strong>Microsoft Defender for Cloud</strong> — security posture management and threat protection.</li>
</ul>`,
      },
    ],
    questions: [
      {
        prompt:
          "An organisation wants to enforce that all resource groups must have a 'CostCenter' tag. Which service should they use?",
        explanation:
          "Azure Policy enforces organisational rules; a 'Require tag' policy is a standard built-in policy.",
        choices: [
          { label: "Microsoft Entra ID" },
          { label: "Azure Policy", isCorrect: true },
          { label: "Azure RBAC" },
          { label: "Microsoft Defender for Cloud" },
        ],
      },
    ],
  },
];

async function main() {
  console.log("Seeding AZ-900 content…");

  // Mock user
  await prisma.user.upsert({
    where: { id: MOCK_USER_ID },
    update: {},
    create: { id: MOCK_USER_ID, name: "Guest Learner" },
  });

  // AZ-900 exam
  const exam = await prisma.exam.upsert({
    where: { slug: "az-900" },
    update: {},
    create: {
      slug: "az-900",
      code: "AZ-900",
      title: "Microsoft Certified: Azure Fundamentals",
      summary:
        "Foundational knowledge of cloud concepts, core Azure services, security, privacy, compliance, pricing, and support.",
      studyGuideUrl:
        "https://learn.microsoft.com/credentials/certifications/resources/study-guides/az-900",
    },
  });

  // Wipe & reseed modules (safe in dev: cascade deletes lessons, questions, choices).
  await prisma.module.deleteMany({ where: { examId: exam.id } });

  for (const [mIdx, m] of modules.entries()) {
    const mod = await prisma.module.create({
      data: {
        examId: exam.id,
        slug: m.slug,
        title: m.title,
        summary: m.summary,
        order: mIdx,
      },
    });

    for (const [lIdx, l] of m.lessons.entries()) {
      await prisma.lesson.create({
        data: {
          moduleId: mod.id,
          slug: l.slug,
          title: l.title,
          order: lIdx,
          bodyHtml: l.bodyHtml.trim(),
        },
      });
    }

    for (const [qIdx, q] of m.questions.entries()) {
      await prisma.question.create({
        data: {
          moduleId: mod.id,
          prompt: q.prompt,
          explanation: q.explanation,
          order: qIdx,
          choices: {
            create: q.choices.map((c, cIdx) => ({
              label: c.label,
              isCorrect: Boolean(c.isCorrect),
              order: cIdx,
            })),
          },
        },
      });
    }
  }

  console.log(`Seeded ${modules.length} modules for exam ${exam.code}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
