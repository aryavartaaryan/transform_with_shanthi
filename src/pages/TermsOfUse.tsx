import PolicyLayout from '../components/PolicyLayout'
import PolicySection from '../components/PolicySection'
import { termsSections } from '../data/policies'

export default function TermsOfUse() {
  return (
    <PolicyLayout
      eyebrow="Legal"
      title="Terms of Use"
      updated="November 2026"
      intro="These Terms of Use set out the terms and conditions for use of the Shanthi Akula website and any content, Public Forums, or services offered on or through the Platform."
    >
      {termsSections.map((section, i) => (
        <PolicySection key={i} section={section} />
      ))}
    </PolicyLayout>
  )
}
