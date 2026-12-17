import HeroSplit3D from '../components/hero/HeroSplit3D';
import HomeHighlights from '../components/HomeHighlights';

export default function Inicio() {
  return (
    <div className="flex flex-col bg-bg-dark">
      <HeroSplit3D />
      <HomeHighlights />
    </div>
  );
}
