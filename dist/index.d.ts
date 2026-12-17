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
    catalogueId?: string | null;
    explanation?: string | null;
    updatedAt?: string;
}
export interface SubmitEvidenceRequest {
    pillar: TrustPillar;
    pathwayType: string;
    payload: Record<string, unknown>;
}
export type PropertyStatus = 'draft' | 'published' | 'archived';
export type PropertyListingStatus = 'draft' | 'available' | 'unavailable' | 'demo_preview';
export interface PropertyDetails {
    privateReference?: string | null;
    publicArea?: string | null;
    postcodeDistrict?: string | null;
    depositAmount?: number | null;
    billsIncluded?: string[];
    billsExcluded?: string[];
    availableFrom?: string | null;
    minTenancyMonths?: number | null;
    expectedTenancyMonths?: number | null;
    propertyType?: string | null;
    bathrooms?: number | null;
    permittedOccupants?: number | null;
    furnishing?: string | null;
    keyFeatures?: string[];
    councilTaxBand?: string | null;
    epcRating?: string | null;
    hmoLicenceStatus?: string | null;
    hmoLicenceDetails?: string | null;
    registrationNumbers?: string[];
    registrationDetails?: string | null;
    heating?: string | null;
    energyFeatures?: string[];
    parking?: string | null;
    outdoorSpace?: string | null;
    accessibilityFeatures?: string[];
    petsPolicy?: string | null;
    smokingPolicy?: string | null;
    otherConditions?: string | null;
    walkthroughUrl?: string | null;
    walkthroughType?: string | null;
}
export interface PublicPropertyDetails extends Omit<PropertyDetails, 'privateReference' | 'registrationNumbers' | 'registrationDetails' | 'hmoLicenceDetails'> {
    publicArea?: string | null;
    postcodeDistrict?: string | null;
}
export interface PropertyPhoto {
    id: string;
    propertyId: string;
    fileName: string;
    mimeType: string;
    sizeBytes: number;
    caption: string | null;
    position: number;
    createdAt: string;
}
export interface PublicPropertyPhoto {
    id: string;
    mimeType: string;
    caption: string | null;
    position: number;
    illustrative?: true;
}
export interface ArcsPreferences {
    priorityOrder: TrustPillar[];
    evidencePreferences: Record<string, 'accept' | 'prefer' | 'not_needed'>;
}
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
    details?: PropertyDetails;
    listingStatus?: PropertyListingStatus;
}
export type OwnerProperty = Property;
export type PublicProperty = Omit<Property, 'addressLine1' | 'postcode' | 'details' | 'listingStatus'> & {
    details: PublicPropertyDetails;
    listingStatus: 'available' | 'demo_preview';
    presentation?: {
        mode: 'synthetic_demo_preview';
        label: string;
        photosIllustrative: true;
    };
    arcsPreferences: ArcsPreferences;
    photos: PublicPropertyPhoto[];
};
export type PropertyResponse = OwnerProperty | PublicProperty;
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
    items: PublicProperty[];
    limit: number;
    offset: number;
    hasMore: boolean;
}
export interface LandlordPublicProperty {
    id: string;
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
export interface TenancyInterestPropertyDetails extends Omit<TenancyInterestPropertySummary, 'addressLine1' | 'postcode'> {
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