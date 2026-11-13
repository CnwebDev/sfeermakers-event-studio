// Only owner-approved, source-verifiable content belongs in these public collections.
export type VerifiedReview = { name: string; event: string; text: string; rating: number; sourceUrl: string; publicationApproved: boolean };
export const verifiedReviews: VerifiedReview[] = [];
export type Project = { slug: string; title: string; description: string; eventType: string; image: string; imageAlt: string; place?: string; clientReaction?: string; reactionApproved?: boolean; publicationApproved: boolean };
export const projects: Project[] = [];
export const legalContent = { privacy: { approved: false, text: "" }, terms: { approved: false, text: "" } };
