import { Project } from '../types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'E-Commerce Checkout Core',
    description: 'High-volume transaction gateway processing cart totals, currency conversions, and promo code validations.',
    language: 'TypeScript',
    lastModified: '15 minutes ago',
    errorCount: 1,
    fixedCount: 28,
    status: 'active',
    fileCount: 42,
    tags: ['Cart', 'Stripe', 'Node', 'Production'],
    totalSessions: 34
  },
  {
    id: 'proj-2',
    name: 'FinTech Algorithmic Engine',
    description: 'Financial portfolio risk modeling, compound yield calculations, and real-time ledger auditing.',
    language: 'Python',
    lastModified: '2 hours ago',
    errorCount: 3,
    fixedCount: 64,
    status: 'active',
    fileCount: 78,
    tags: ['Quant', 'FastAPI', 'NumPy', 'Securities'],
    totalSessions: 82
  },
  {
    id: 'proj-3',
    name: 'Cloud Identity Microservice',
    description: 'OAuth2/OIDC provider managing session tokens, multi-tenant RBAC, and zero-trust authentication.',
    language: 'JavaScript',
    lastModified: 'Yesterday',
    errorCount: 0,
    fixedCount: 19,
    status: 'completed',
    fileCount: 24,
    tags: ['Auth', 'JWT', 'Security', 'Express'],
    totalSessions: 22
  },
  {
    id: 'proj-4',
    name: 'High-Throughput Ingestion Pipeline',
    description: 'Event-driven streaming worker group handling 50k telemetry events per second via Kafka.',
    language: 'Go',
    lastModified: '2 days ago',
    errorCount: 2,
    fixedCount: 41,
    status: 'active',
    fileCount: 36,
    tags: ['Goroutines', 'Kafka', 'Streaming', 'Microservices'],
    totalSessions: 49
  },
  {
    id: 'proj-5',
    name: 'Banking Gateway Core',
    description: 'Enterprise ISO-8583 payment protocol adapter with strict ACID balance guarantees.',
    language: 'Java',
    lastModified: '3 days ago',
    errorCount: 1,
    fixedCount: 52,
    status: 'active',
    fileCount: 112,
    tags: ['Spring Boot', 'ACID', 'Enterprise', 'PCI-DSS'],
    totalSessions: 58
  },
  {
    id: 'proj-6',
    name: 'Embedded Sensor Telemetry',
    description: 'Low-latency firmware communication protocol for IoT vibration and temperature sensors.',
    language: 'C++',
    lastModified: '5 days ago',
    errorCount: 4,
    fixedCount: 33,
    status: 'active',
    fileCount: 18,
    tags: ['Firmware', 'IoT', 'Realtime', 'C++20'],
    totalSessions: 39
  },
  {
    id: 'proj-7',
    name: 'Memory-Safe Search Indexer',
    description: 'Blazing fast inverted index builder with custom SIMD-accelerated tokenization.',
    language: 'Rust',
    lastModified: '1 week ago',
    errorCount: 0,
    fixedCount: 17,
    status: 'completed',
    fileCount: 29,
    tags: ['MemorySafety', 'SIMD', 'Search', 'Wasm'],
    totalSessions: 18
  },
  {
    id: 'proj-8',
    name: 'Legacy Monolith API Wrapper',
    description: 'Deprecated PHP 7.4 facade being ported to modern containerized microservices.',
    language: 'PHP',
    lastModified: '3 weeks ago',
    errorCount: 8,
    fixedCount: 12,
    status: 'archived',
    fileCount: 95,
    tags: ['Legacy', 'Migration', 'Docker'],
    totalSessions: 25
  }
];
