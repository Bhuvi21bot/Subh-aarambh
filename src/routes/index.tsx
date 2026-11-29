// src/routes/index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { weddingData } from "@/data/weddingData";
import { Loader } from "@/components/Loader";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { HeroCover } from "@/components/HeroCover";
import { Invitation } from "@/components/Invitation";
import { MeetCouple } from "@/components/MeetCouple";
import { SaveTheDate } from "@/components/SaveTheDate";
import { PhotoGallery } from "@/components/PhotoGallery";
import { EventBook } from "@/components/WeddingFunctions/EventBook";
import { RSVP } from "@/components/RSVP";
import { Closing } from "@/components/Closing";
import { Petals } from "@/components/Petals";
import { MusicToggle } from "@/components/MusicToggle";
import { useLenis } from "@/hooks/useLenis";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `Shubh Aarambh | ${weddingData.couple.groom.name} & ${weddingData.couple.bride.name}`,
      },
      {
        name: "description",
        content: `Join ${weddingData.couple.groom.name} and ${weddingData.couple.bride.name} for a royal Indian wedding celebration in Jaisalmer.`,
      },
      {
        property: "og:title",
        content: `Shubh Aarambh | ${weddingData.couple.groom.name} & ${weddingData.couple.bride.name}`,
      },
      {
        property: "og:description",
        content: "A royal wedding invitation in Jaisalmer.",
      },
      { property: "og:type", content: "website" },
      { name: "color-scheme", content: "light" },
    ],
  }),
  component: InvitationPage,
});

function InvitationPage() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  // Initialize smooth scroll via Lenis synced with GSAP
  useLenis(loadingComplete);

  return (
    <div className="invite-page relative selection:bg-champagne selection:text-maroon">
      {/* Thin gold scroll progress bar at the top */}
      <ScrollProgressBar />

      {/* 0) Loader with 0->100% counter and asset preloading */}
      {!loadingComplete && <Loader onComplete={() => setLoadingComplete(true)} />}

      {/* Floating Petals Layer */}
      <Petals count={16} />

      {/* Floating Music Controller */}
      <MusicToggle src={weddingData.music} />

      {/* 1) Hero Cover (100svh) */}
      <HeroCover
        onTapMagic={() => {
          document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* 2) Invitation (Ganesha + Shloka + Family blessings) */}
      <Invitation />

      {/* 3) Meet The Couple */}
      <MeetCouple />

      {/* 4) Save The Date (Hanging seal drag & countdown) */}
      <SaveTheDate />

      {/* 5) Photo Memories & Lightbox */}
      <PhotoGallery />

      {/* 6) Wedding Functions (Book-style event experience) */}
      <EventBook />

      {/* 7) RSVP (Attending toggle, chips, stepper, local storage fallback) */}
      <RSVP />

      {/* 8) Closing (Monogram, blessings, thank you) */}
      <Closing />
    </div>
  );
}
