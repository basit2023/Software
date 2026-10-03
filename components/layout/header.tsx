import { Button, Container } from "@/components/ui";
import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { Logo } from "@/components/navigation/logo";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-200 bg-white/95">
      <Container className="relative flex h-[4.5rem] items-center justify-between gap-5">
        <Logo />
        <div className="ml-auto flex items-center gap-4">
          <DesktopNavigation />
          <div className="hidden lg:block">
            <Button conversionEvent="start_project_click" href="/quote">Start Your Project</Button>
          </div>
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
