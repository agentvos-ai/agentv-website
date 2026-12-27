// scripts/validate-manifest.js
const fs = require('fs');
const path = require('path');

const targetManifestFiles = [
  'src/app/routes.tsx',
  'src/app/experiments.ts',
  'src/analytics/events.ts',
  'src/analytics/consent.ts',
  'src/content/experiments.ts',
  'src/content/risk_monitor.ts',
  'src/content/partners.ts',
  'src/content/industries.ts',
  'src/content/metrics.ts',
  'src/components/layout/Navbar.tsx',
  'src/components/layout/ThinStrip.tsx',
  'src/components/layout/Footer.tsx',
  'src/components/layout/MobileNav.tsx',
  'src/components/layout/MobileConversionDock.tsx',
  'src/components/layout/Layout.tsx',
  'src/components/marketing/Hero.tsx',
  'src/components/marketing/TrustStrip.tsx',
  'src/components/marketing/EconomicBottleneck.tsx',
  'src/components/marketing/VerificationLoop.tsx',
  'src/components/marketing/ControlPlaneOverview.tsx',
  'src/components/marketing/RiskMonitorFeed.tsx',
  'src/components/enterprise/VerificationCertificate.tsx',
  'src/components/enterprise/ConnectorGrid.tsx',
  'src/components/enterprise/ArchitectureDiagram.tsx',
  'src/components/enterprise/ComplianceMatrix.tsx',
  'src/components/enterprise/DeploymentModels.tsx',
  'src/pages/solutions/ProductionReadiness.tsx',
  'src/pages/solutions/RiskCompliance.tsx',
  'src/pages/solutions/ContinuousAssurance.tsx',
  'src/pages/industries/Healthcare.tsx',
  'src/pages/industries/Insurance.tsx',
  'src/pages/industries/FinancialServices.tsx',
  'src/pages/industries/CriticalInfrastructure.tsx',
  'src/pages/Platform.tsx',
  'src/pages/HowVerificationWorks.tsx',
  'src/pages/TrustSecurity.tsx',
  'src/pages/RiskMonitor.tsx',
  'src/pages/Company.tsx',
  'src/pages/Docs.tsx',
  'src/pages/Partners.tsx',
  'src/pages/Resources.tsx',
  'src/pages/BookDemo.tsx'
];

function runValidation() {
  console.log('Starting enterprise manifest and route validation...');
  let missingFiles = 0;

  // 1. Check physical file existence for all 42 target items
  targetManifestFiles.forEach((fileRelativePath) => {
    const absolutePath = path.resolve(process.cwd(), fileRelativePath);
    if (!fs.existsSync(absolutePath)) {
      console.error(`[MISSING FILE] Target manifest file not found on disk: ${fileRelativePath}`);
      missingFiles++;
    }
  });

  if (missingFiles > 0) {
    console.error(`Validation failed: ${missingFiles} required manifest files are missing.`);
    process.exit(1);
  } else {
    console.log(`Success: All ${targetManifestFiles.length} target files are present on disk.`);
  }

  // 2. Scan src/app/routes.tsx for import integrity
  const routesPath = path.resolve(process.cwd(), 'src/app/routes.tsx');
  const routesContent = fs.readFileSync(routesPath, 'utf8');

  // Basic check to verify that all primary route elements are imported and referenced
  const requiredKeywords = [
    'Layout',
    'Home',
    'Platform',
    'TrustSecurity',
    'RiskMonitor',
    'Partners',
    'Resources',
    'BookDemo',
    'Company',
    'Docs'
  ];

  let missingReferences = 0;
  requiredKeywords.forEach((keyword) => {
    if (!routesContent.includes(keyword)) {
      console.warn(`[WARNING] Route file may lack reference to key component: ${keyword}`);
      missingReferences++;
    }
  });

  console.log('Route registry scan complete.');
  if (missingReferences === 0) {
    console.log('All core route references accounted for in routes.tsx.');
  }
}

runValidation();