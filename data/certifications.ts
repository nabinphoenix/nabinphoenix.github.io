export interface Certification {
  name: string
  issuer: string
  status: string
  description: string
  credentialUrl?: string
}

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    status: 'Certified',
    description:
      'Validated foundational understanding of AWS Cloud architecture, core services, security and compliance, and cloud billing and pricing models.'
  }
]
