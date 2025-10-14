import SuffleHero from "./components/SuffleHero";
import { TextParallaxContentExample } from "./components/TextParallaxContent";
import { Example } from "./components/RetractingSidebar";
import { VelocityText } from "./components/VelocityText";

export default function Home() {
  return (
     <div>
      <SuffleHero />
      <TextParallaxContentExample />
      <VelocityText />
      <Example />
     </div>
  );
}
