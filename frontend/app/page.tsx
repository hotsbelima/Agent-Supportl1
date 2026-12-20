import { StartScenario } from "@/components/start-scenario";
import { ThemeToggle } from "@/components/theme-toggle";

export default function HomePage() {
  return (
    <main className="home-shell">
      <section className="home-hero">
        <div className="hero-copy">
          <h1>Автономный агент поддержки L1</h1>
          <p>Расследует инциденты, сопоставляет факты, предлагает решения и выполняет согласованные с человеком действия</p>
        </div>
        <ThemeToggle />
      </section>

      <StartScenario />
    </main>
  );
}
