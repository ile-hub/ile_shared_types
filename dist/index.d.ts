export type UserRole = 'renter' | 'landlord' | 'institution_admin' | 'platform_admin';
export interface AuthUser {
    id: string;
    email: string;
    role: UserRole;
}
export interface RenterProfileSummary {
    kind: 'renter';
    bio: string | null;
    institutionId: string | null;
    createdAt: string;
}
export interface LandlordProfileSummary {
    kind: 'landlord';
    companyName: string | null;
    verificationStatus: string;
    createdAt: string;
}
export interface MeResponse {
    id: string;
    email: string;
    role: UserRole;
    displayName: string | null;
    profile: RenterProfileSummary | LandlordProfileSummary | null;
}
export type TrustPillar = 'community' | 'affordability' | 'reliability' | 'stability';
export type EvidenceStatus = 'submitted' | 'verified' | 'rejected' | 'withdrawn';
export interface EvidenceItem {
    id: string;
    renterId: string;
    pillar: TrustPillar;
    pathwayType: string;
    payload: Record<string, unknown>;
    status: EvidenceStatus;
    createdAt: string;
}
export interface SubmitEvidenceRequest {
    pillar: TrustPillar;
    pathwayType: string;
    payload: Record<string, unknown>;
}
export type PropertyStatus = 'draft' | 'published' | 'archived';
export type PropertyRule = 'no_smoking' | 'no_pets' | 'sharers_ok';
export declare const PROPERTY_RULES: readonly PropertyRule[];
export interface Property {
    id: string;
    landlordId: string;
    title: string | null;
    description: string | null;
    addressLine1: string;
    city: string;
    postcode: string;
    bedrooms: number;
    rentAmount: number;
    currency: string;
    propertyRules: PropertyRule[];
    status: PropertyStatus;
    publishedAt: string | null;
    archivedAt: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface CreatePropertyRequest {
    title?: string | null;
    description?: string | null;
    addressLine1: string;
    city: string;
    postcode: string;
    bedrooms: number;
    rentAmount: number;
    propertyRules?: PropertyRule[];
}
export type UpdatePropertyRequest = Partial<CreatePropertyRequest>;
export interface PropertyFeedResponse {
    items: Property[];
    limit: number;
    offset: number;
    hasMore: boolean;
}
export interface LandlordPublicProperty {
    id: string;
    addressLine1: string;
    city: string;
    bedrooms: number;
    rentAmount: number;
}
export interface LandlordPublicProfile {
    id: string;
    displayName: string;
    memberSince: string;
    properties: LandlordPublicProperty[];
}
export type TenancyInterestStatus = 'pending' | 'matched' | 'declined' | 'withdrawn';
export interface ExpressInterestRequest {
    propertyId: string;
    renterId?: string;
}
export interface TenancyInterestPropertySummary {
    addressLine1: string;
    city: string;
    postcode: string;
    bedrooms: number;
    rentAmount: number;
    currency: string;
}
export interface TenancyInterestPropertyDetails extends TenancyInterestPropertySummary {
    title: string | null;
    description: string | null;
    propertyRules: PropertyRule[];
}
interface TenancyInterestBase {
    id: string;
    renterId: string;
    propertyId: string;
    status: TenancyInterestStatus;
    renterInterestedAt: string | null;
    landlordInterestedAt: string | null;
    matchedAt: string | null;
    createdAt: string;
}
export interface RenterTenancyInterest extends TenancyInterestBase {
    viewerSide: 'renter';
    counterparty: {
        displayName: string | null;
    };
    property: TenancyInterestPropertyDetails | null;
}
export interface LandlordTenancyInterest extends TenancyInterestBase {
    viewerSide: 'landlord';
    counterparty: {
        displayName: string | null;
    };
    property: TenancyInterestPropertySummary;
}
export type TenancyInterest = RenterTenancyInterest | LandlordTenancyInterest;
export {};
//# sourceMappingURL=index.d.ts.map