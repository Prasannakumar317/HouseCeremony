import React, { useState } from 'react';
import { motion } from 'framer-motion';
import RibbonOpening from './components/RibbonOpening';
import MusicPlayer from './components/MusicPlayer';
import InvitationHero from './components/InvitationHero';
import EventDetails from './components/EventDetails';
import CountdownTimer from './components/CountdownTimer';
import VenueLocation from './components/VenueLocation';
import CeremonyTimeline from './components/CeremonyTimeline';
import HomeGallery from './components/HomeGallery';
import FamilyWelcome from './components/FamilyWelcome';
import ShareInvitation from './components/ShareInvitation';
import Footer from './components/Footer';
import { AmbientPetalsAndParticles } from './components/FloralDecorations';

export default function App() {
  const [entranceCompleted, setEntranceCompleted] = useState(false);
  const [startMusicRequested, setStartMusicRequested] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#FFF8E7] text-[#2F1B25]">
      {/* Symmetrical Desktop Royal Palace Side Gold Pillar Borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-3 z-30 hidden w-3 border-x border-[#D4AF37]/45 bg-gradient-to-b from-[#D4AF37]/10 via-transparent to-[#D4AF37]/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-3 z-30 hidden w-3 border-x border-[#D4AF37]/45 bg-gradient-to-b from-[#D4AF37]/10 via-transparent to-[#D4AF37]/10 lg:block"
      />

      {/* Royal Palace Virtual Ribbon Cutting Entrance */}
      {!entranceCompleted && (
        <RibbonOpening
          onStartMusic={() => setStartMusicRequested(true)}
          onComplete={() => setEntranceCompleted(true)}
        />
      )}

      {/* Floating Royal Music Controls */}
      <MusicPlayer shouldAutoStart={startMusicRequested} />

      {/* Multicoloured Marigold, Rose & Jasmine Petals + Golden Particles */}
      {entranceCompleted && <AmbientPetalsAndParticles count={16} />}

      {/* Main Royal Invitation Flow */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: entranceCompleted ? 1 : 0.1 }}
        transition={{ duration: 0.95, ease: 'easeOut' }}
        className="relative z-10"
        aria-hidden={!entranceCompleted}
      >
        <InvitationHero />
        <EventDetails />
        <CountdownTimer />
        <CeremonyTimeline />
        <VenueLocation />
        <HomeGallery />
        <FamilyWelcome />
        <ShareInvitation />
        <Footer />
      </motion.main>
    </div>
  );
}
