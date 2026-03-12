import Hero from '../components/sections/Hero';
import Ticker from '../components/sections/Ticker';
import WhyThisMatters from '../components/sections/ReliabilityGap';
import HowItWorks from '../components/sections/HowItWorks';
import Leaderboard from '../components/sections/Leaderboard';
import Features from '../components/sections/Features';
import Pricing from '../components/sections/Pricing';

const Home = () => {
  return (
    <>
      <Hero />
      <Ticker />
      <WhyThisMatters />
      <HowItWorks />
      <Leaderboard />
      <Features />
      <Pricing />
    </>
  );
};

export default Home;
