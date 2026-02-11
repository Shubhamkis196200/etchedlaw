import { useParams, Navigate } from 'react-router-dom'
import NDAGenerator from '../tools/NDAGenerator'
import LLCOperatingAgreement from '../tools/LLCOperatingAgreement'
import FreelanceContract from '../tools/FreelanceContract'
import PrivacyPolicyGenerator from '../tools/PrivacyPolicyGenerator'
import TermsOfServiceGenerator from '../tools/TermsOfServiceGenerator'
import CookiePolicyGenerator from '../tools/CookiePolicyGenerator'
import NonCompeteAgreement from '../tools/NonCompeteAgreement'
import EmploymentOfferLetter from '../tools/EmploymentOfferLetter'
import IndependentContractorAgreement from '../tools/IndependentContractorAgreement'
import CeaseAndDesist from '../tools/CeaseAndDesist'
import PowerOfAttorney from '../tools/PowerOfAttorney'
import SmallClaimsCalculator from '../tools/SmallClaimsCalculator'
import StatuteOfLimitations from '../tools/StatuteOfLimitations'
import LegalFeeEstimator from '../tools/LegalFeeEstimator'
import CourtFilingFeeCalculator from '../tools/CourtFilingFeeCalculator'
import ChildSupportEstimator from '../tools/ChildSupportEstimator'
import DivorceCostCalculator from '../tools/DivorceCostCalculator'
import WillChecklist from '../tools/WillChecklist'
import LeaseAgreementBuilder from '../tools/LeaseAgreementBuilder'
import EvictionNoticeGenerator from '../tools/EvictionNoticeGenerator'
import BusinessNameChecker from '../tools/BusinessNameChecker'
import TrademarkSearchGuide from '../tools/TrademarkSearchGuide'
import PatentTimelineCalculator from '../tools/PatentTimelineCalculator'
import LawSchoolCalculator from '../tools/LawSchoolCalculator'

const toolComponents: Record<string, React.FC> = {
  'nda-generator': NDAGenerator,
  'llc-operating-agreement': LLCOperatingAgreement,
  'freelance-contract-generator': FreelanceContract,
  'privacy-policy-generator': PrivacyPolicyGenerator,
  'terms-of-service-generator': TermsOfServiceGenerator,
  'cookie-policy-generator': CookiePolicyGenerator,
  'non-compete-agreement': NonCompeteAgreement,
  'employment-offer-letter': EmploymentOfferLetter,
  'independent-contractor-agreement': IndependentContractorAgreement,
  'cease-and-desist': CeaseAndDesist,
  'power-of-attorney': PowerOfAttorney,
  'small-claims-calculator': SmallClaimsCalculator,
  'statute-of-limitations': StatuteOfLimitations,
  'legal-fee-estimator': LegalFeeEstimator,
  'court-filing-fee-calculator': CourtFilingFeeCalculator,
  'child-support-estimator': ChildSupportEstimator,
  'divorce-cost-calculator': DivorceCostCalculator,
  'will-checklist-generator': WillChecklist,
  'lease-agreement-builder': LeaseAgreementBuilder,
  'eviction-notice-generator': EvictionNoticeGenerator,
  'business-name-checker': BusinessNameChecker,
  'trademark-search-guide': TrademarkSearchGuide,
  'patent-timeline-calculator': PatentTimelineCalculator,
  'law-school-calculator': LawSchoolCalculator,
}

export default function ToolPage() {
  const { slug } = useParams<{ slug: string }>()
  if (!slug || !toolComponents[slug]) return <Navigate to="/tools" />
  const Component = toolComponents[slug]
  return <Component />
}
