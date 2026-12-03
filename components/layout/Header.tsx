'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { toolCategories as configCategories } from '@/lib/tool-categories';
import { toolIndex } from '@/lib/tool-index';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Shield,
  Menu,
  ChevronDown,
  Image,
  FileText,
  Type,
  Video,
  Music,
  Home,
  Wrench,
  Github,
  Calendar,
  FileJson,
  ShieldCheck,
  Globe,
  LucideIcon,
  Info,
  MessageSquare,
  Sparkles,
  Search,
} from 'lucide-react';
import { GlobalSearchModal } from './GlobalSearchModal';

const primaryNav = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'All Tools', href: '/tools', icon: Wrench },
];

const secondaryNav = [
  { name: 'About', href: '/about', icon: Info },
  { name: 'Contact', href: '/contact', icon: MessageSquare },
];

// Map string icon names from config to Lucide components
const iconMap: Record<string, LucideIcon> = {
  Image,
  FileText,
  Type,
  Video,
  Music,
  Calendar,
  FileJson,
  ShieldLock: ShieldCheck,  // ShieldLock doesn't exist in lucide, using ShieldCheck
  Globe,
};

// Calculate counts dynamically from filtered toolIndex
const toolCategories = configCategories.map(category => {
  const count = toolIndex.filter(tool => tool.category === category.id).length;
  // Only include categories that match the ones we want to show in header or all of them?
  // The original hardcoded list had these specific ones.
  // The icon logic needs to map the string 'Image' to the component Image
  const IconComponent = iconMap[category.icon] || Wrench;

  return {
    name: category.label,
    href: `/tools/${category.id}`,
    icon: IconComponent,
    count,
  };
});

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const categoryMenuRef = useRef<HTMLDivElement>(null);

  // The category menu used to be CSS hover only, which made it unreachable by
  // keyboard (no focusable trigger, nothing to focus inside) and by touch (no
  // hover state). It is now a disclosure button: click or Enter toggles it,
  // Escape and outside clicks close it, and hover still opens it on pointer
  // devices as long as focus has not moved inside.
  useEffect(() => {
    if (!categoriesOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!categoryMenuRef.current?.contains(event.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCategoriesOpen(false);
        categoryMenuRef.current?.querySelector('button')?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [categoriesOpen]);

  // A route change closes the menu even when the click landed on a link.
  // Adjusting state during render (rather than in an effect) avoids the extra
  // render pass and the cascading-render warning that comes with it.
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setCategoriesOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-orange-500">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-bold">Leyun Tools</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {/* Primary Nav: Home, All Tools */}
            {primaryNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    size="sm"
                    className="gap-1.5"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                    {item.name === 'All Tools' && (
                      <span className="text-[11px] font-mono px-1.5 py-0.2 rounded-full bg-muted text-muted-foreground">
                        {toolIndex.length}
                      </span>
                    )}
                  </Button>
                </Link>
              );
            })}

            {/* Tools Dropdown - Categories */}
            <div
              ref={categoryMenuRef}
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => {
                // Keep it open while focus is inside: a keyboard user who
                // tabbed into the list should not lose it when the pointer
                // happens to leave the panel.
                if (!categoryMenuRef.current?.contains(document.activeElement)) {
                  setCategoriesOpen(false);
                }
              }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                aria-expanded={categoriesOpen}
                aria-controls="header-category-menu"
                onClick={() => setCategoriesOpen((open) => !open)}
              >
                <Image className="h-4 w-4" />
                Categories
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </Button>
              <div
                id="header-category-menu"
                hidden={!categoriesOpen}
                className="absolute top-full left-0 pt-2"
              >
                <div className="w-56 rounded-lg border bg-popover p-2 shadow-lg">
                  {toolCategories.map((category) => (
                    <Link key={category.name} href={category.href}>
                      <div className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none transition-colors">
                        <span className="flex items-center gap-2">
                          <category.icon className="h-4 w-4 text-muted-foreground" />
                          {category.name}
                        </span>
                        {category.count > 0 && (
                          <span className="text-xs text-muted-foreground">
                            {category.count}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Secondary Nav: About, Contact */}
            {secondaryNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    size="sm"
                    className="gap-2"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Quick Search Trigger (Desktop) */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-lg border-muted-foreground/20 text-muted-foreground hover:text-foreground text-xs font-normal"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search {toolIndex.length}+ tools...</span>
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-0.5 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>

            {/* Quick Search Trigger (Mobile) */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              className="sm:hidden min-h-[44px] min-w-[44px] text-muted-foreground"
              aria-label="Search tools"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden min-h-[44px] min-w-[44px]">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-6 pt-6">
                  {/* Logo in Mobile */}
                  <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-orange-500">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-bold">Leyun Tools</span>
                  </Link>

                  {/* Search in Mobile Drawer */}
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSearchOpen(true);
                    }}
                    className="w-full justify-start gap-2.5 min-h-[44px] text-muted-foreground text-sm font-normal"
                  >
                    <Search className="h-4 w-4" />
                    <span>Search {toolIndex.length}+ tools...</span>
                  </Button>

                  {/* Main Navigation */}
                  <div className="space-y-1">
                    <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Navigation
                    </p>
                    {primaryNav.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <div className={`flex items-center justify-between rounded-lg px-3 py-2.5 min-h-[44px] transition-colors ${isActive ? 'bg-muted' : 'hover:bg-muted'
                            }`}>
                            <div className="flex items-center gap-3">
                              <item.icon className="h-5 w-5" />
                              <span className="font-medium text-sm">{item.name}</span>
                            </div>
                            {item.name === 'All Tools' && (
                              <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded-full">
                                {toolIndex.length}
                              </span>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Tool Categories */}
                  <div className="space-y-1">
                    <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Tool Categories
                    </p>
                    {toolCategories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="flex items-center justify-between rounded-lg px-3 py-2.5 min-h-[44px] hover:bg-muted transition-colors">
                          <span className="flex items-center gap-3">
                            <category.icon className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm">{category.name}</span>
                          </span>
                          {category.count > 0 && (
                            <span className="text-xs bg-muted px-2 py-0.5 rounded-full font-mono">
                              {category.count}
                            </span>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* About & Contact */}
                  <div className="space-y-1">
                    <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      More
                    </p>
                    {secondaryNav.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <div className={`flex items-center gap-3 rounded-lg px-3 py-2.5 min-h-[44px] transition-colors ${isActive ? 'bg-muted' : 'hover:bg-muted'
                            }`}>
                            <item.icon className="h-5 w-5" />
                            <span className="font-medium text-sm">{item.name}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Privacy Badge */}
                  <div className="mt-auto rounded-lg bg-muted p-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Private by Design</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      All tools process files in your browser. Nothing is uploaded to any server.
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <GlobalSearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
