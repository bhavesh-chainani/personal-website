import { ArrowUp } from 'lucide-react'
import { profile } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="wrap">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a className="quiet-link" href="#top">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  )
}
