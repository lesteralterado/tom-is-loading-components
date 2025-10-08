import SuffleHero from "./components/SuffleHero";
import { TextParallaxContentExample } from "./components/TextParallaxContent";
import { Example } from "./components/RetractingSidebar";

export default function Home() {
  return (
     <div>
      <SuffleHero />
      <TextParallaxContentExample />
      <Example />
     </div>
  );
}
