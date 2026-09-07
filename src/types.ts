export type InspectionMode = 'inspector_mobile' | 'regulator_portal';

export type PackagingType = 'box' | 'pouch' | 'bottle' | 'can' | 'foil_wrapper' | 'tin';

export type CalibrationReference = {
  id: string;
  name: string;
  physicalDimensionMm: number; // reference dimension in mm
  description: string;
};

export interface Rule6DeclarationItem {
  id: string;
  ruleCode: string;
  field: string;
  required: boolean;
  status: 'compliant' | 'violation' | 'warning' | 'not_detected';
  extractedValue?: string;
  statutoryRequirement: string;
  detectedIssue?: string;
  confidence: number;
  boundingBox?: { x: number; y: number; width: number; height: number }; // percentage 0-100
  measuredHeightMm?: number;
  minRequiredHeightMm?: number;
}

export interface FontMeasurement {
  field: string;
  text: string;
  pixelHeight: number;
  measuredHeightMm: number;
  minRequiredHeightMm: number;
  status: 'compliant' | 'violation';
  box: { x: number; y: number; width: number; height: number };
}

export interface PdpAnalysis {
  packageWidthCm: number;
  packageHeightCm: number;
  totalAreaCm2: number;
  pdpAreaCm2: number;
  pdpPercentage: number;
  requiredRule7Category: string;
  minimumNumeralHeightMm: number;
  minimumLetterHeightMm: number;
}

export interface EmaapRegistration {
  registrationNumber: string;
  companyName: string;
  registeredAddress: string;
  state: string;
  commodityCategories: string[];
  status: 'valid' | 'expired' | 'suspended' | 'unregistered';
  issueDate: string;
  validUntil: string;
  rule27Compliant: boolean;
}

export interface LabelAuditResult {
  auditId: string;
  timestamp: string;
  productName: string;
  brand: string;
  packagingType: PackagingType;
  imageUrl: string;
  processingTimeSeconds: number;
  overallCompliance: 'compliant' | 'non_compliant' | 'conditional';
  complianceScore: number; // 0 - 100
  inspectorId: string;
  location: {
    city: string;
    state: string;
    marketName: string;
    coordinates?: string;
  };
  declarations: Rule6DeclarationItem[];
  pdpAnalysis: PdpAnalysis;
  fontMeasurements: FontMeasurement[];
  emaapVerification: EmaapRegistration;
  detectedLanguages: string[];
  surfaceCurvatureHandled: boolean;
  lightingCondition: 'optimal' | 'low_light' | 'foil_glare' | 'skewed';
  suggestedNotice?: {
    eligibleForRule32: boolean;
    recommendedPenaltyInr: number;
    statutorySection: string;
    violationsSummary: string[];
  };
}

export interface ECommerceAuditResult {
  auditId: string;
  timestamp: string;
  marketplace: 'Amazon' | 'Flipkart' | 'Blinkit' | 'Zepto' | 'Meesho' | 'Other';
  productUrl: string;
  productTitle: string;
  listedPriceInr: number;
  mrpInr: number;
  discountPercentage: number;
  overallCompliance: 'compliant' | 'non_compliant';
  complianceScore: number;
  rule6_10_checks: {
    countryOfOriginDisplayed: boolean;
    countryOfOriginValue?: string;
    countryOfOriginFilterMatches: boolean;
    unitSalePriceDisplayed: boolean;
    unitSalePriceValue?: string;
    manufacturerAddressComplete: boolean;
    importerDetailsProvided: boolean;
    netQuantityClear: boolean;
    expiryDateVisible: boolean;
    imageResolutionCompliant: boolean;
  };
  deceptivePracticeFlags: string[];
  recommendedNotice: boolean;
}

export interface LegalNotice {
  noticeId: string;
  dateOfIssue: string;
  ruleCode: string; // e.g. "Rule 32 / Sec 36"
  targetEntityName: string;
  targetAddress: string;
  productName: string;
  batchNumber?: string;
  inspectionLocation: string;
  inspectionOfficer: string;
  officerDesignation: string;
  violations: string[];
  statutoryClauses: string[];
  compoundingFeeInr: number;
  responseDeadlineDays: number;
  evidenceSnapshotUrl: string;
  status: 'draft' | 'issued' | 'compounded' | 'escalated_to_court';
}
