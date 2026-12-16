import type { Metadata } from 'next';
import NxHero from '@/components/nx/NxHero';
import { AboutStory, AboutBand, AboutWhy, AboutDepartments } from '@/components/about/AboutScenes';
import Management from '@/components/home/Management';
import ContactFrame from '@/components/nx/ContactFrame';
import { nxFonts } from '@/lib/fonts';
import { story } from '@/data/company';

export const metadata: Metadata = { title: 'אודות', description: 'אשכר נדל״ן — יזמות ובנייה מאז 1994. הסיפור, ההנהלה, המחלקות וההסמכות.' };

/** About — opens with the shared page hero (same as urban renewal), then the site's dark/light rhythm. */
export default function About() {
  return (
    <div className={`nx nx-atmos ${nxFonts}`}>
      <NxHero id="ab-title" kicker="ABOUT ESHKAR" lines={['שלושים שנה', 'של יזמות ובנייה.']} image="/images/about/about-evening.jpg" alt="מגדל מגורים בשעת שקיעה, אור חם בין העצים" pos="50% 55%" lead={story.today} />
      <AboutStory />
      <AboutBand />
      <Management showLink={false} />
      <AboutWhy />
      <AboutDepartments />
      <ContactFrame id="about-contact" />
    </div>
  );
}
