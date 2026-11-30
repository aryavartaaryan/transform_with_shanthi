/**
 * Therapeutic approaches — preserved from the existing website's
 * "Therapeutic Approaches" section. No approaches added or removed.
 */

export interface Approach {
  name: string
  shortName: string
  description: string
}

export const approaches: Approach[] = [
  {
    name: 'Rational Emotive Behavioral Therapy',
    shortName: 'REBT',
    description:
      'A practical, present-focused approach that explores how our beliefs and thinking shape our emotional and behavioural responses — helping you challenge unhelpful patterns and choose more rational, empowering ones.',
  },
  {
    name: 'Neo-Freudian / Psychodynamic Therapy',
    shortName: 'Psychodynamic',
    description:
      'An exploration of the deeper layers of the mind — early experiences, unconscious patterns and relationships — to understand how the past continues to shape present feelings and choices.',
  },
  {
    name: 'Acceptance and Commitment Therapy',
    shortName: 'ACT',
    description:
      'A mindfulness-based approach that supports psychological flexibility — learning to accept difficult feelings while committing to values-driven action, so you can move toward the life that matters to you.',
  },
  {
    name: 'Trauma-Informed Care',
    shortName: 'TIC',
    description:
      'A framework that recognises the widespread impact of trauma and builds sessions around safety, choice and collaboration — ensuring you always move at a pace that feels right for you.',
  },
]
