import '../src/style.css';
import {
  createIcons,
  Music,
  Volume2,
  VolumeX,
  Sparkles,
  Heart,
  Calendar,
  MapPin,
  Clock,
  Navigation,
  X,
  Check,
  ChevronDown,
  Minus,
  Plus,
  Phone,
  Flame,
  Utensils,
  Wine,
  MailOpen
} from 'lucide';

import { initEnvelopeCurtain } from '../src/js/envelope.js';
import { initCountdownTimer } from '../src/js/countdown.js';
import { initRSVPForm } from '../src/js/rsvp.js';
import { initAudioPlayer } from '../src/js/audio.js';

document.addEventListener('DOMContentLoaded', () => {
  createIcons({
    icons: {
      Music,
      Volume2,
      VolumeX,
      Sparkles,
      Heart,
      Calendar,
      MapPin,
      Clock,
      Navigation,
      X,
      Check,
      ChevronDown,
      Minus,
      Plus,
      Phone,
      Flame,
      Utensils,
      Wine,
      MailOpen
    }
  });

  // 1. Luxury Plum Cover Screen ("Tap to Enter / Open Invitation")
  initEnvelopeCurtain();

  // 2. Homecoming Countdown (Saturday, 30 January 2027, 6:00 PM Asia/Colombo)
  initCountdownTimer('2027-01-30T18:00:00+05:30');

  // 3. Homecoming RSVP & Calendar Form (Separate localStorage + Homecoming RSVPs tab)
  initRSVPForm({
    eventName: 'Homecoming',
    storageKey: 'homecoming_rsvp_chathuka_dilsha',
    calendarTitle: "Chathuka & Dilsha's Homecoming",
    calendarDetails: 'Homecoming Celebration · At The Tamarind Banquet Hotel - Delgoda (From 6:00 PM onwards)',
    calendarLocation: 'Tamarind Banquet Hotel, 135 New Kandy Road, Siyambalape Watta, Delgoda',
    calendarDates: '20270130T123000Z/20270130T180000Z',
    confettiColors: ['#D4AF37', '#F0D994', '#7B3E68', '#FAF3E8', '#3B1E36'],
    darkTheme: true
  });

  // 4. Romantic Ambient Melody Toggle
  initAudioPlayer();

  // 5. Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
});
