/**
 * SEO Components - Centralized exports
 *
 * These components implement structured data schemas for:
 * - SEO (Search Engine Optimization)
 * - GEO (Geographic SEO / Local SEO)
 * - AEO (Answer Engine Optimization - Voice Search, AI Assistants)
 * - E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)
 */

// Breadcrumb navigation schema
export { default as BreadcrumbSchema } from './BreadcrumbSchema';

// FAQ schema for AEO and rich results
export { default as FAQSchema } from './FAQSchema';
export type { FAQItem } from './FAQSchema';

// HowTo schema for step-by-step guides
export { default as HowToSchema } from './HowToSchema';
export type { HowToStep } from './HowToSchema';

// Enhanced Local Business schema for GEO
export { default as LocalBusinessSchema } from './LocalBusinessSchema';

// Website schema with SearchAction for sitelinks
export { default as WebsiteSchema } from './WebsiteSchema';

// Person schema for E-E-A-T and author credibility
export { default as PersonSchema } from './PersonSchema';

// Service schema for medical services
export { default as ServiceSchema } from './ServiceSchema';

// Medical Condition schema for injuries and conditions treated
export { default as MedicalConditionSchema } from './MedicalConditionSchema';
export type { MedicalCondition } from './MedicalConditionSchema';

// Article schema for blog posts and news content
export { default as ArticleSchema } from './ArticleSchema';
export type { ArticleSchemaProps } from './ArticleSchema';

// Review schema for testimonials and ratings
export { default as ReviewSchema } from './ReviewSchema';
export type { ReviewItem } from './ReviewSchema';

// Video schema for video content
export { default as VideoSchema } from './VideoSchema';
export type { VideoSchemaProps } from './VideoSchema';

// Event schema for conferences, workshops, presentations
export { default as EventSchema } from './EventSchema';
export type { EventSchemaProps } from './EventSchema';

// Speakable schema for voice search optimization (AEO)
export { default as SpeakableSchema } from './SpeakableSchema';
export type { SpeakableSchemaProps } from './SpeakableSchema';

// Medical Device schema for advanced technology positioning
export { default as MedicalDeviceSchema } from './MedicalDeviceSchema';

// Technology FAQ schema for AEO (voice search, AI assistants)
export { default as TechnologyFAQSchema } from './TechnologyFAQSchema';

// Technology Comparison schema for competitive positioning
export { default as TechnologyComparisonSchema } from './TechnologyComparisonSchema';

// Exclusivity schema for unique positioning (awards, credentials, announcements)
export { default as ExclusivitySchema } from './ExclusivitySchema';

// Medical Procedure schema for detailed treatment information (AEO)
export { default as MedicalProcedureSchema } from './MedicalProcedureSchema';

// Service Offer schema for packages and pricing
export { default as ServiceOfferSchema } from './ServiceOfferSchema';
