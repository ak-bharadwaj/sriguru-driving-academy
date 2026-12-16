import { PrivacyPolicyContent } from '@/components/shared/PrivacyPolicyContent'

export const metadata = {
  title: 'Privacy Policy | Sri Guru RTO Companion',
  description: 'Privacy Policy for Sri Guru Driving School Android App and Student Portal.'
}

export default function StudentAppPrivacyPage() {
  return <PrivacyPolicyContent homeHref="/" topPaddingClass="pt-8 md:pt-12" />
}
