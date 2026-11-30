import PolicyLayout from '../components/PolicyLayout'
import PolicySection from '../components/PolicySection'
import { privacyPolicySections, privacyPolicyExtra } from '../data/policies'

export default function PrivacyPolicy() {
  return (
    <PolicyLayout
      eyebrow="Privacy"
      title="Privacy Policy"
      updated="November 2026"
      intro="This Privacy Policy governs the manner in which Shanthi Akula collects, uses, maintains and discloses information of its users, and describes the privacy rights and choices available to you."
    >
      {[...privacyPolicySections, ...privacyPolicyExtra].map((section, i) => (
        <PolicySection key={i} section={section} />
      ))}
    </PolicyLayout>
  )
}
