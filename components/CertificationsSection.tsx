'use client'

import AnimatedSection from '@/components/AnimatedSection'
import { certifications } from '@/data/certifications'
import { motion } from 'framer-motion'
import { Award, CheckCircle2, ExternalLink } from 'lucide-react'

interface CertificationsSectionProps {
  headingLevel?: 'h2' | 'h3'
  delay?: number
}

export default function CertificationsSection({
  headingLevel = 'h2',
  delay = 0.5,
}: CertificationsSectionProps) {
  const HeadingTag = headingLevel
  const CardHeadingTag = headingLevel === 'h2' ? 'h3' : 'h4'

  return (
    <AnimatedSection delay={delay} className="mb-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
          <Award className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <HeadingTag className="text-2xl font-bold text-gray-900 dark:text-white">
          Certifications
        </HeadingTag>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 p-6 md:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <CardHeadingTag className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {cert.name}
                  </CardHeadingTag>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                    <CheckCircle2 size={13} />
                    {cert.status}
                  </span>
                </div>
                <p className="text-primary-600 dark:text-primary-400 font-semibold text-sm md:text-base">
                  {cert.issuer}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed pt-1">
                  {cert.description}
                </p>
              </div>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${cert.name}`}
                  className="self-start p-2 text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all shrink-0"
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  )
}
