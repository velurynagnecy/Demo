import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SectionEditorialAbout } from './components/SectionEditorialAbout';
import { RoomShowcase } from './components/RoomShowcase';
import { ExperienceGrid } from './components/ExperienceGrid';
import { GuestReviews } from './components/GuestReviews';
import { GalleryMasonry } from './components/GalleryMasonry';
import { LocationGuide } from './components/LocationGuide';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

import { RoomDetailModal } from './components/RoomDetailModal';
import { BookingConfirmationModal } from './components/BookingConfirmationModal';
import { ConciergeModal } from './components/ConciergeModal';

import { Room } from './types';

export default function App() {
  const [selectedRoomForModal, setSelectedRoomForModal] = useState<Room | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [bookingRoomId, setBookingRoomId] = useState<string | undefined>(undefined);
  const [isConciergeModalOpen, setIsConciergeModalOpen] = useState<boolean>(false);

  const handleOpenBooking = (roomId?: string) => {
    setBookingRoomId(roomId);
    setIsBookingModalOpen(true);
  };

  const handleExploreRoomsClick = () => {
    const roomsSection = document.querySelector('#rooms');
    if (roomsSection) {
      roomsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConfirmBookingFromSection = (details: {
    checkIn: string;
    checkOut: string;
    guests: number;
    roomId: string;
  }) => {
    setBookingRoomId(details.roomId);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#1A1A1A] font-sans selection:bg-[#B99A5E] selection:text-white relative">
      
      {/* Top Header Navigation */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenConcierge={() => setIsConciergeModalOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* Section 1: Hero Cinema */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onExploreRooms={handleExploreRoomsClick}
        />

        {/* Section 2: Editorial Narrative */}
        <SectionEditorialAbout />

        {/* Section 3: Room Showcase */}
        <RoomShowcase
          onSelectRoom={(room) => setSelectedRoomForModal(room)}
          onBookRoom={(roomId) => handleOpenBooking(roomId)}
        />

        {/* Section 4: Experiences & USPs */}
        <ExperienceGrid />

        {/* Section 5: Guest Reviews */}
        <GuestReviews />

        {/* Section 6: Architectural Gallery */}
        <GalleryMasonry />

        {/* Section 7: Location & Travel Guide */}
        <LocationGuide />

        {/* Section 8: Call to Action Booking Bar */}
        <BookingSection
          onConfirmBooking={handleConfirmBookingFromSection}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenConcierge={() => setIsConciergeModalOpen(true)}
      />

      {/* Room Detail Modal */}
      {selectedRoomForModal && (
        <RoomDetailModal
          room={selectedRoomForModal}
          onClose={() => setSelectedRoomForModal(null)}
          onBook={(roomId) => {
            setSelectedRoomForModal(null);
            handleOpenBooking(roomId);
          }}
        />
      )}

      {/* Booking Confirmation Modal */}
      {isBookingModalOpen && (
        <BookingConfirmationModal
          initialRoomId={bookingRoomId}
          onClose={() => setIsBookingModalOpen(false)}
        />
      )}

      {/* Concierge Assistance Modal */}
      {isConciergeModalOpen && (
        <ConciergeModal
          onClose={() => setIsConciergeModalOpen(false)}
        />
      )}

    </div>
  );
}
