import { Link } from 'react-router-dom'
import { Sparkles, ExternalLink, Globe, Code2, Mail } from 'lucide-react'
import { SITE_CONFIG } from '@/config'

const footerLinks = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Interview Types', href: '#categories' },
    { label: 'API', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Status', href: '#' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Security', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-warm-sand/30 bg-warm-cream/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="text-lg font-bold font-[Cormorant_Garamond] tracking-tight">
                <span className="text-gradient">PrepWise</span>
                <span className="text-surface-700"> AI</span>
              </span>
            </Link>
            <p className="text-sm text-surface-500 max-w-xs mb-6 leading-relaxed">
              AI-powered interview preparation to help you practice, improve, and land your dream job.
            </p>
            <div className="flex items-center gap-2">
              <a href={SITE_CONFIG.social.twitter} className="p-2.5 rounded-full bg-white/60 hover:bg-white border border-warm-sand/30 hover:border-warm-sand/50 transition-all duration-300 hover:-translate-y-0.5" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 text-surface-500" />
              </a>
              <a href={SITE_CONFIG.social.linkedin} className="p-2.5 rounded-full bg-white/60 hover:bg-white border border-warm-sand/30 hover:border-warm-sand/50 transition-all duration-300 hover:-translate-y-0.5" target="_blank" rel="noopener noreferrer">
                <Globe className="w-4 h-4 text-surface-500" />
              </a>
              <a href={SITE_CONFIG.social.github} className="p-2.5 rounded-full bg-white/60 hover:bg-white border border-warm-sand/30 hover:border-warm-sand/50 transition-all duration-300 hover:-translate-y-0.5" target="_blank" rel="noopener noreferrer">
                <Code2 className="w-4 h-4 text-surface-500" />
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="p-2.5 rounded-full bg-white/60 hover:bg-white border border-warm-sand/30 hover:border-warm-sand/50 transition-all duration-300 hover:-translate-y-0.5">
                <Mail className="w-4 h-4 text-surface-500" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-surface-700 mb-4">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-surface-500 hover:text-surface-800 transition-colors duration-200">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-warm-sand/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-surface-400">
            &copy; {new Date().getFullYear()} PrepWise AI. All rights reserved.
          </p>
          <p className="text-sm text-surface-400">
            Built with AI for better interviews.
          </p>
        </div>
      </div>
    </footer>
  )
}
