import React from 'react';
import { Helmet } from 'react-helmet';
import PublicHeader from 'components/ui/PublicHeader';
import GoalsHero from './components/GoalsHero';
import MissionVision from './components/MissionVision';
import CoreValues from './components/CoreValues';
import OurImpact from './components/OurImpact';
import Roadmap from './components/Roadmap';
import TeamSection from './components/TeamSection';

const GoalsPage = () => {
  return (
    <>
      <Helmet>
        <title>Our Goals & Mission - EduEval AI | Transforming Education Assessment</title>
        <meta
          name="description"
          content="Learn about EduEval AI's mission to revolutionize education assessment through AI. Our vision, values, and commitment to transforming evaluation."
        />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <PublicHeader />
        <GoalsHero />
        <MissionVision />
        <CoreValues />
        <OurImpact />
        <Roadmap />
        <TeamSection />
      </div>
    </>
  );
};

export default GoalsPage;
