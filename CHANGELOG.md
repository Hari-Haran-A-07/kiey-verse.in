# Changelog

All notable changes to the KIEY VERSE website will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [2.2.0] - 2026-12-20

### Added
- GitHub Actions CI workflow (`.github/workflows/ci.yml`), issue/PR templates, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `.editorconfig`, and `.nvmrc`
- Dedicated `/services` and `/about` static routes with updated `sitemap.xml`
- `OfferCatalog` structured data schema in `schemaData.ts`
- `ContactContext` cross-section inquiry prefill and copy-email action in `ContactSection`
- `SkipToContent` keyboard accessibility link and `#main-content` landmarks across pages
- Unit tests for `companyContent` data integrity (`src/data/companyContent.test.ts`)

### Changed
- Added ARIA `tablist`/`tab`/`tabpanel` semantics and deliverables rendering in `ServicesEcosystemSection`
- Added ARIA tabs and `useId()` SVG gradient ID in `DigitalGrowthEngineSection`
- Enabled mobile slider controls and scroll boundary states in `IndustriesSection`
- Cleaned unused imports and normalized heading hierarchy across page sections

### Fixed
- Added responsive SVG `viewBox` and unique gradient ID to `VisionGlobalSection` network arcs

## [2.1.0] - 2026-10-20

### Added
- Comprehensive README with project documentation
- Contributing guidelines for developers
- Code of Conduct for community standards
- SEO constants and configuration module
- Custom React hooks for reusable logic
- Error boundary component for graceful error handling
- Loading skeleton components for better UX
- 404 Not Found page
- Privacy Policy page
- Terms of Service page
- Accessibility improvements across all components
- Performance optimization utilities
- Animation constants module
- Environment variable validation
- ESLint configuration enhancements
- Prettier code formatting configuration

### Changed
- Enhanced metadata for improved SEO
- Optimized Tailwind CSS configuration
- Improved TypeScript strict mode settings

### Fixed
- Asset path resolution for GitHub Pages deployment
- Mobile responsiveness edge cases

## [2.0.0] - 2026-01-15

### Added
- Complete website redesign with Next.js 15
- Framer Motion animations throughout
- Interactive background canvas
- Enterprise-grade contact form API
- Structured data (JSON-LD) for SEO
- GitHub Actions deployment workflow

## [1.0.0] - 2024-12-01

### Added
- Initial KIEY VERSE website launch
