"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  MapPin,
  Music,
  Music2,
  CalendarDays,
  Clock,
  ChevronDown,
} from "lucide-react";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const audioRef = useRef<HTMLAudioElement>(null);

  // WEDDING DATE
  const weddingDate = new Date("2027-03-01T00:00:00").getTime();

  // COUNTDOWN
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(
            difference / (1000 * 60 * 60 * 24)
          ),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) /
              (1000 * 60 * 60)
          ),
          minutes: Math.floor(
            (difference % (1000 * 60 * 60)) /
              (1000 * 60)
          ),
          seconds: Math.floor(
            (difference % (1000 * 60)) / 1000
          ),
        });
      } else {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
      }
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  // ENTER INVITATION
  const enterInvitation = async () => {
    setEntered(true);

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch (error) {
        console.error("Music could not be played:", error);
      }
    }

    setTimeout(() => {
      document
        .getElementById("invitation")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 300);
  };

  // MUSIC
  const toggleMusic = async () => {
    if (!audioRef.current) return;

    try {
      if (musicPlaying) {
        audioRef.current.pause();
        setMusicPlaying(false);
      } else {
        await audioRef.current.play();
        setMusicPlaying(true);
      }
    } catch (error) {
      console.error("Music could not be played:", error);
    }
  };

  return (
    <main>
      {/* BACKGROUND MUSIC */}
      <audio ref={audioRef} loop>
        <source
          src="/music/wedding.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* MUSIC BUTTON */}
      {entered && (
        <button
          className="music-button"
          onClick={toggleMusic}
          aria-label="Toggle wedding music"
        >
          {musicPlaying ? (
            <Music2 size={22} />
          ) : (
            <Music size={22} />
          )}
        </button>
      )}

      {/* OPENING SCREEN */}
      {!entered && (
        <section className="opening-screen">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
            }}
            className="opening-content"
          >
            <p className="ganesh">
              ॥ শ্রী শ্রী গণেশায় নমঃ ॥
            </p>

            <div className="flower">
              ✿
            </div>

            <h2>
              শুভ বিবাহ
            </h2>

            <h1>
              Sougata{" "}
              <span>❤️</span>{" "}
              Anushree
            </h1>

            <p className="date">
              ১ মার্চ, ২০২৭
            </p>

            <button
              className="enter-button"
              onClick={enterInvitation}
            >
              আমাদের আনন্দে যোগ দিন
            </button>
          </motion.div>
        </section>
      )}

      {/* MAIN WEDDING WEBSITE */}
      {entered && (
        <>
          {/* HERO SECTION */}
          <section className="hero">
            <div className="hero-overlay">
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                }}
              >
                <p>
                  ॥ শ্রী শ্রী গণেশায় নমঃ ॥
                </p>

                <h3>
                  শুভ বিবাহ
                </h3>

                <h1>
                  Sougata{" "}
                  <span>❤️</span>{" "}
                  Anushree
                </h1>

                <p className="hero-date">
                  ১ মার্চ, ২০২৭
                </p>

                <ChevronDown
                  className="down-icon"
                />
              </motion.div>
            </div>
          </section>

          {/* INVITATION SECTION */}
          <section
            id="invitation"
            className="invitation-section"
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <p className="small-title">
                সাদর নিমন্ত্রণ
              </p>

              <h2>
                আমাদের নতুন জীবনের শুরু
              </h2>

              <Heart className="heart-icon" />

              <p className="invitation-text">
                মহান ঈশ্বরের অশেষ কৃপায় এবং
                আপনাদের সকলের আশীর্বাদে আমাদের
                জীবনের এক নতুন অধ্যায়ের শুভ সূচনা
                হতে চলেছে।
              </p>

              <p className="invitation-text">
                আমাদের
              </p>

              <h3 className="couple-names">
                Sougata ❤️ Anushree
              </h3>

              <p className="invitation-text">
                -এর শুভ পরিণয় উপলক্ষে আপনাকে
                সপরিবারে সাদর আমন্ত্রণ জানাচ্ছি।
              </p>

              <p className="invitation-text">
                আপনাদের স্নেহ, ভালোবাসা,
                উপস্থিতি ও আশীর্বাদ আমাদের
                এই আনন্দকে পূর্ণতা দেবে।
              </p>

              <p className="invitation-text">
                তাই আমাদের জীবনের এই বিশেষ দিনে
                আপনাদের সপরিবার উপস্থিতি
                একান্তভাবে কামনা করছি।
              </p>
            </motion.div>
          </section>

          {/* COUNTDOWN SECTION */}
          <section className="countdown-section">
            <h2>
              আমাদের শুভ দিনের আর মাত্র
            </h2>

            <div className="countdown">
              <div>
                <strong>
                  {timeLeft.days}
                </strong>

                <span>
                  দিন
                </span>
              </div>

              <div>
                <strong>
                  {timeLeft.hours}
                </strong>

                <span>
                  ঘন্টা
                </span>
              </div>

              <div>
                <strong>
                  {timeLeft.minutes}
                </strong>

                <span>
                  মিনিট
                </span>
              </div>

              <div>
                <strong>
                  {timeLeft.seconds}
                </strong>

                <span>
                  সেকেন্ড
                </span>
              </div>
            </div>
          </section>

          {/* EVENTS SECTION */}
          <section className="events-section">
            <p className="small-title">
              অনুষ্ঠানসমূহ
            </p>

            <h2>
              আমাদের বিশেষ দিনগুলি
            </h2>

            <div className="events-grid">

              {/* GAYE HOLUD */}
              <div className="event-card">
                <div className="event-icon">
                  🌼
                </div>

                <h3>
                  গায়ে হলুদ
                </h3>

                <p>
                  <CalendarDays size={17} />
                  তারিখ শীঘ্রই জানানো হবে
                </p>

                <p>
                  <Clock size={17} />
                  সময় শীঘ্রই জানানো হবে
                </p>

                <p>
                  <MapPin size={17} />
                  অনুষ্ঠানের স্থান
                </p>
              </div>

              {/* WEDDING */}
              <div className="event-card main-event">
                <div className="event-icon">
                  ❤️
                </div>

                <h3>
                  শুভ বিবাহ
                </h3>

                <p>
                  <CalendarDays size={17} />
                  ১ মার্চ, ২০২৭
                </p>

                <p>
                  <Clock size={17} />
                  সময় শীঘ্রই জানানো হবে
                </p>

                <p>
                  <MapPin size={17} />
                  বিবাহের স্থান
                </p>
              </div>

              {/* BOU BHAT */}
              <div className="event-card">
                <div className="event-icon">
                  ✨
                </div>

                <h3>
                  বৌভাত
                </h3>

                <p>
                  <CalendarDays size={17} />
                  তারিখ শীঘ্রই জানানো হবে
                </p>

                <p>
                  <Clock size={17} />
                  সময় শীঘ্রই জানানো হবে
                </p>

                <p>
                  <MapPin size={17} />
                  অনুষ্ঠানের স্থান
                </p>
              </div>

            </div>
          </section>

          {/* PHOTO GALLERY */}
          <section className="gallery-section">
            <p className="small-title">
              আমাদের গল্প
            </p>

            <h2>
              কিছু সুন্দর মুহূর্ত
            </h2>

            <div className="gallery">
              <motion.img
                src="/images/couple1.jpg"
                alt="Sougata and Anushree"
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                }}
              />

              <motion.img
                src="/images/couple2.jpg"
                alt="Sougata and Anushree"
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                }}
              />

              <motion.img
                src="/images/couple3.jpg"
                alt="Sougata and Anushree"
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1,
                }}
              />
            </div>
          </section>

          {/* LOCATION SECTION */}
          <section className="location-section">
            <MapPin size={45} />

            <h2>
              অনুষ্ঠানের স্থান
            </h2>

            <h3>
              আমাদের বিবাহের অনুষ্ঠানস্থল
            </h3>

            <p>
              সঠিক লোকেশন দেখতে নিচের
              Google Maps বাটনে ক্লিক করুন
            </p>

            <a
              href="https://maps.app.goo.gl/yBPrAjkD7yLZCWfw9"
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
            >
              <MapPin size={20} />
              Google Maps এ দেখুন
            </a>
          </section>

          {/* FOOTER */}
          <footer>
            <Heart
              size={20}
              fill="currentColor"
            />

            <h2>
              Sougata & Anushree
            </h2>

            <p>
              আপনাদের উপস্থিতি আমাদের আনন্দকে
              আরও সুন্দর করে তুলবে
            </p>

            <p className="footer-date">
              ১ মার্চ, ২০২৭
            </p>

            <p>
              ❤️
            </p>
          </footer>
        </>
      )}
    </main>
  );
}