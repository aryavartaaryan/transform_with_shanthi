import PolicyLayout from '../components/PolicyLayout'
import PolicySection from '../components/PolicySection'
import { refundSections } from '../data/policies'

export default function RefundPolicy() {
  return (
    <PolicyLayout
      eyebrow="Refunds"
      title="Refund Policy"
      updated="November 2026"
      intro="Please review this policy before purchasing digital products on this Platform."
    >
      {refundSections.map((section, i) => (
        <PolicySection key={i} section={section} />
      ))}
    </PolicyLayout>
  )
}
