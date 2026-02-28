import Hero from "@/components/sections/Hero";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import StorySnippet from "@/components/sections/StorySnippet";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import InstagramFeed from "@/components/sections/InstagramFeed";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <StorySnippet />
      <Services />
      <Testimonials />
      <InstagramFeed />
      <CtaBanner />
    </>
  );
}
