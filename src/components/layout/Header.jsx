import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { Logo } from '../common/Logo'
import { Button } from '../common/Button'
import { mainNavigation, primaryCta } from '../../data/navigation'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../utils/cn'

export function Header() {
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => event.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <>
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
        solid
          ? 'border-line bg-white/95 shadow-[0_1px_12px_rgb(16_27_53/0.05)] backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNavigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative inline-flex h-10 items-center rounded-md px-3.5 font-display text-[0.9375rem] font-medium transition-colors',
                      isActive ? 'text-navy' : 'text-muted hover:text-navy',
                      'after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-left after:bg-royal after:transition-transform after:duration-300',
                      isActive ? 'after:scale-x-100' : 'after:scale-x-0',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button to={primaryCta.to} className="hidden lg:inline-flex">
            {primaryCta.label}
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex size-11 items-center justify-center rounded-md border border-line bg-white text-navy transition-colors hover:bg-canvas lg:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

    {/* Kept outside <header>: its backdrop-filter would otherwise become the containing block for this fixed panel. */}
      <div
        id="mobile-navigation"
        className={cn(
          'fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-line bg-white transition-[opacity,visibility] duration-300 lg:hidden',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <nav aria-label="Mobile" className="container-page flex min-h-full flex-col py-6">
          <ul className="flex flex-col">
            {mainNavigation.map((item, index) => (
              <li key={item.to} className="border-b border-line">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between py-5 font-display text-2xl font-semibold transition-colors',
                      isActive ? 'text-royal' : 'text-navy hover:text-royal',
                    )
                  }
                >
                  {item.label}
                  <span className="font-sans text-xs font-medium text-muted" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <Button to={primaryCta.to} size="lg" withArrow className="w-full">
              {primaryCta.label}
            </Button>
          </div>
        </nav>
      </div>
    </>
  )
}
