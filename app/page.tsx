import { FallingText } from '@/components/FallingText';
import { About, Career, Contact, Footer, Services, SkillSection, Work } from '@/components/Sections';
import { Motion } from '@/components/Motion';
import { SideNav } from '@/components/SideNav';
import { person } from '@/lib/content';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Motion />
      <SideNav />
      <main id="main">
        <section id="top" className="hero" data-pin>
          <div className="hero-screen">
            <header className="topbar">
              <a className="brand" href="#top">{person.name}</a>
              <a href="#work">Work</a>
              <a href="#career">Career</a>
              <a href="#contact">Contact</a>
            </header>
            <FallingText
              label="Rhazel Galura turns messy work into software that runs itself."
              lines={[
                { text: 'Rhazel Galura' },
                { text: 'turns messy work', dim: true },
                { text: 'into software' },
                { text: 'that runs itself.' },
              ]}
            />
            <div className="hero-foot">
              <p>AI and full stack developer. I build AI agents, automation and the applications around them, with experience at QTX Group and Accenture.</p>
              <div>
                <a className="btn solid" href="#work">See the work</a>
                <a className="btn" href={`mailto:${person.email}`}>Email me</a>
              </div>
            </div>
          </div>
        </section>
        <About />
        <Services />
        <SkillSection />
        <Career />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
