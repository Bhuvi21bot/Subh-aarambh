// src/data/weddingData.ts
// All copy, dates, images, venue and events come from here. No hardcoded content in components.

import groomPhoto from "@/assets/groom.png";
import bridePhoto from "@/assets/bride.png";
import coverPhoto from "@/assets/cover.jpg";
import haldiPhoto from "@/assets/haldi.webp";
import mehndiPhoto from "@/assets/mehndi.webp";
import sangeetPhoto from "@/assets/sangeet.webp";
import weddingPhoto from "@/assets/wedding.webp";
import receptionPhoto from "@/assets/reception.webp";
import customPhoto from "@/assets/custom.webp";
import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.png";
import gallery4 from "@/assets/gallery-4.png";
import gallery5 from "@/assets/gallery-5.png";
import gallery6 from "@/assets/gallery-6.png";

export interface WeddingEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  label: string;
  venue: string;
  desc: string;
  image: string;
  mapsUrl: string;
  calendarStart: string;
  calendarEnd: string;
  hours?: number;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export const weddingData = {
  hashtag: "#ForeverTogether",
  familyClosing: "With blessings and love from both families.",
  couple: {
    groom: {
      name: "Ramakant Lavanya",
      role: "The Groom",
      relation: "Son of",
      parents: "Mr. Dharmesh Kumar & Mrs. Seema Parashar",
      photo: groomPhoto, // REPLACE_ME: Replace with actual groom photo
    },
    bride: {
      name: "Diksha Parashar",
      role: "The Bride",
      parents: "Mr. Dharmesh Kumar & Mrs. Seema Parashar",
      photo: bridePhoto, // REPLACE_ME: Replace with actual bride photo
    },
  },
  coverImage: coverPhoto, // REPLACE_ME: Replace with actual cover asset/poster
  weddingDate: "2027-02-20T19:00:00+05:30",
  venue: "Riddhi Siddhi Palace, Fatehpur Sikri",
  mapsQuery: "Riddhi Siddhi Palace, Fatehpur Sikri",
  shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ,\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  music: "/audio/theme.mp3", // REPLACE_ME: Audio source URL/file
  rsvpEndpoint: "", // optional; falls back to localStorage
  events: [
    {
      id: "haldi",
      name: "Haldi",
      date: "2026-12-20",
      time: "18:00",
      label: "Sun, 20 Dec 2026",
      venue: "Suryagarh Palace, Jaisalmer",
      desc: "Turmeric, marigolds and laughter — a golden morning to bless the couple.",
      image: haldiPhoto, // REPLACE_ME
      mapsUrl: "https://maps.google.com/?q=Suryagarh+Palace%2C+Jaisalmer",
      calendarStart: "20261220T180000",
      calendarEnd: "20261220T210000",
      hours: 3,
    },
    {
      id: "mehndi",
      name: "Mehndi",
      date: "2027-02-12",
      time: "09:00",
      label: "Fri, 12 Feb 2027",
      venue: "Suryagarh Palace, Jaisalmer",
      desc: "Intricate henna, jasmine strands and songs under the evening trees.",
      image: mehndiPhoto, // REPLACE_ME
      mapsUrl: "https://maps.google.com/?q=Suryagarh+Palace%2C+Jaisalmer",
      calendarStart: "20270212T090000",
      calendarEnd: "20270212T120000",
      hours: 3,
    },
    {
      id: "sangeet",
      name: "Sangeet",
      date: "2027-02-14",
      time: "19:00",
      label: "Sun, 14 Feb 2027",
      venue: "Suryagarh Palace, Jaisalmer",
      desc: "Music, dance and a night of celebration with family and friends.",
      image: sangeetPhoto, // REPLACE_ME
      mapsUrl: "https://maps.google.com/?q=Suryagarh+Palace%2C+Jaisalmer",
      calendarStart: "20270214T190000",
      calendarEnd: "20270214T220000",
      hours: 3,
    },
    {
      id: "wedding",
      name: "Wedding",
      date: "2027-02-20",
      time: "19:00",
      label: "Mon, 20 Feb 2027",
      venue: "Riddhi Siddhi Palace, Fatehpur Sikri",
      desc: "The sacred thaali ceremony under the floral mandapam, amid nadaswaram and blessings.",
      image: weddingPhoto, // REPLACE_ME
      mapsUrl: "https://maps.google.com/?q=Riddhi+Siddhi+Palace%2C+Fatehpur+Sikri",
      calendarStart: "20270220T190000",
      calendarEnd: "20270220T220000",
      hours: 3,
    },
    {
      id: "reception",
      name: "Reception",
      date: "2027-02-16",
      time: "19:00",
      label: "Tue, 20 Feb 2027",
      venue: "Riddhi Siddhi Palace, Fatehpur Sikri",
      desc: "An elegant evening to greet the newlyweds and share a festive feast.",
      image: receptionPhoto, // REPLACE_ME
      mapsUrl: "https://maps.google.com/?q=Riddhi+Siddhi+Palace%2C+Fatehpur+Sikri",
      calendarStart: "20270216T190000",
      calendarEnd: "20270216T220000",
      hours: 3,
    },
    {
      id: "custom",
      name: "Custom Event",
      date: "2027-02-17",
      time: "19:00",
      label: "Wed, 17 Feb 2027",
      venue: "Suryagarh Palace, Jaisalmer",
      desc: "Celebrate this memorable occasion with us as we create beautiful moments together.",
      image: customPhoto, // REPLACE_ME
      mapsUrl: "https://maps.google.com/?q=Suryagarh+Palace%2C+Jaisalmer",
      calendarStart: "20270217T190000",
      calendarEnd: "20270217T220000",
      hours: 3,
    },
  ] as WeddingEvent[],
  gallery: [
    {
      src: gallery1, // REPLACE_ME
      alt: "Diksha and Ramakant celebrating together",
      caption: "Moments of pure laughter and joy.",
    },
    {
      src: gallery2, // REPLACE_ME
      alt: "Diksha and Ramakant walking beneath palace arches",
      caption: "Under the timeless arches of Suryagarh.",
    },
    {
      src: gallery3, // REPLACE_ME
      alt: "A tender moment between Diksha and Ramakant",
      caption: "A promise of forever in every glance.",
    },
    {
      src: gallery4, // REPLACE_ME
      alt: "Diksha and Ramakant sharing a joyful embrace",
      caption: "Wrapped in celebration and warmth.",
    },
    {
      src: gallery5, // REPLACE_ME
      alt: "Diksha in her rose-colored celebration outfit",
      caption: "Grace, elegance and radiant smiles.",
    },
    {
      src: gallery6, // REPLACE_ME
      alt: "Diksha and Ramakant beneath the evening lights",
      caption: "Golden hours turning into sparkling nights.",
    },
  ] as GalleryItem[],
};
