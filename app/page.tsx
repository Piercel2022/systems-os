import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Drivers from "./components/Drivers";
import HowItWorks from "./components/HowItWorks";
import Products from "./components/Products";
import Proof from "./components/ Proof";
import FreeTools from "./components/FreeTools";
import BlogPreview from "./components/BlogPreview";
import Philosophy from "./components/Philosophy";
import CTA from "./components/CTA";

import Section from "./components/Section";

export default function Home() {
  return (
    <main>
      <Hero />

      <Section>
        <Problem />
      </Section>

      <Section>
        <Drivers />
      </Section>

      <Section>
        <HowItWorks />
      </Section>

      <Section>
        <Products title={""} description={""} />
      </Section>

      <Section>
        <Proof />
      </Section>

      <Section>
        <FreeTools />
      </Section>

      <Section>
        <BlogPreview />
      </Section>

      <Section>
        <Philosophy />
      </Section>

      <Section>
        <CTA />
      </Section>
      <form name="lead-capture" method="POST"  action="/thank-you" data-netlify="true" hidden>
          <input type="hidden" name="form-name" value="lead-capture" />
          <input type="email" name="email" />
        </form>
    </main>
  );
}