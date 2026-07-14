import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionContainer, Card, Button, Badge, Typography } from '@/components/ui'
import { PRICING_PLANS } from '@/constants'
import { fadeInUp, staggerContainer, staggerItem, hoverLift } from '@/animations'
import { cn } from '@/utils/cn'

export default function PricingSection() {
  return (
    <SectionContainer id="pricing">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <motion.div variants={fadeInUp}>
          <span className="inline-block px-5 py-1.5 rounded-full bg-primary-100/50 border border-primary-200/40 text-sm font-medium text-primary-600 mb-5 tracking-wide">
            Pricing
          </span>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="h2" className="mb-4" >
            Simple, Transparent
            <span className="text-gradient"> Pricing</span>
          </Typography>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <Typography variant="lead" className="max-w-2xl mx-auto">
            Start for free, upgrade when you are ready. No hidden fees.
          </Typography>
        </motion.div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
      >
        {PRICING_PLANS.map((plan) => (
          <motion.div
            key={plan.name}
            variants={staggerItem}
            whileHover={hoverLift}
          >
            <Card
              className={cn(
                'h-full flex flex-col',
                plan.highlighted && 'border-primary-300/50 shadow-xl shadow-primary-400/8 bg-white/70 relative'
              )}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant={plan.highlighted ? 'primary' : 'accent'}>
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <div className="mb-6">
                <Typography variant="h3" className="mb-2" >{plan.name}</Typography>
                <Typography variant="muted" className="mb-4">{plan.description}</Typography>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-surface-850" >{plan.price}</span>
                  {plan.period && (
                    <span className="text-surface-400 text-sm">{plan.period}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-surface-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/register" className="block">
                <Button
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  )
}
