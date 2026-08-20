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
  const weddingDate = new Date("2027-03-01T20:00:00").getTime();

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
              সৌগত চ্যাটার্জী{" "}
              <span>❤️</span>{" "}
              অনুশ্রী মুখার্জী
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

                <p className="divider-flower-light">
                  ✿
                </p>

                <h3>
                  শুভ বিবাহ
                </h3>

                <h1>
                  সৌগত চ্যাটার্জী{" "}
                  <span>❤️</span>{" "}
                  অনুশ্রী মুখার্জী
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
                সস্নেহ আমন্ত্রণ
              </p>

              <h2 className="invite-heading">
                <span className="bloom">🌸</span>
                শুভ বিবাহ
                <span className="bloom">🌸</span>
              </h2>

              <Heart className="heart-icon" fill="currentColor" size={18} />

              <div className="invitation-letter">
                <p className="invitation-text">
                  পরম আনন্দের সঙ্গে জানাই যে, আমাদের
                  জীবনের এক শুভ ও স্মরণীয় দিনে
                </p>

                <h3 className="couple-names">
                  সৌগত চ্যাটার্জী ❤️ অনুশ্রী মুখার্জী
                </h3>

                <p className="invitation-text">
                  বিবাহবন্ধনে আবদ্ধ হতে চলেছি। এই
                  শুভক্ষণে তোমার উপস্থিতি ও আন্তরিক
                  আশীর্বাদ আমাদের জন্য অমূল্য হয়ে থাকবে।
                </p>

                <p className="invitation-text">
                  শুভ বিবাহের তারিখ ১ মার্চ, ২০২৭,
                  স্থান হামিরহাটি, সোনামুখী, বাঁকুড়া।
                </p>

                <p className="invitation-text">
                  সকল ব্যস্ততার মাঝে সময় করে আমাদের
                  এই শুভ অনুষ্ঠানে উপস্থিত থেকে
                  নবদম্পতিকে আশীর্বাদ করো।
                </p>

                <p className="invite-signature">
                  সস্নেহে,
                  <strong>সৌগত চ্যাটার্জী ও অনুশ্রী মুখার্জী</strong>
                </p>
              </div>

              <p className="invite-note">
                🌿 আপনজনের উপস্থিতিতেই পূর্ণতা পায়
                আনন্দের এই আয়োজন।
              </p>
            </motion.div>
          </section>

          {/* COUNTDOWN SECTION */}
          <section className="countdown-section">
            <p className="divider-flower-light">
              ✿
            </p>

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
            <p className="divider-flower">
              ✿
            </p>

            <p className="small-title">
              অনুষ্ঠানসমূহ
            </p>

            <div className="events-grid">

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
                  রাত্রি ৮টা
                </p>

                <p>
                  <MapPin size={17} />
                  হামিরহাটি, সোনামুখী, বাঁকুড়া
                </p>
              </div>

            </div>
          </section>

          {/* PHOTO GALLERY */}
          <section className="gallery-section">
            <p className="divider-flower">
              ✿
            </p>

            <p className="small-title">
              আমাদের গল্প
            </p>

            <div className="gallery">
              <motion.img
                src="/images/couple2.jpg"
                alt="সৌগত চ্যাটার্জী ও অনুশ্রী মুখার্জী"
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
                src="/images/couple3.jpg"
                alt="সৌগত চ্যাটার্জী ও অনুশ্রী মুখার্জী"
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
            </div>
          </section>

          {/* LOCATION SECTION */}
          <section className="location-section">
            <p className="divider-flower">
              ✿
            </p>

            <div className="location-card">
              <MapPin size={45} />

              <h2>
                অনুষ্ঠানের স্থান
              </h2>

              <h3>
                হামিরহাটি, সোনামুখী, বাঁকুড়া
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
            </div>
          </section>

          {/* FOOTER */}
          <footer>
            <Heart
              size={20}
              fill="currentColor"
            />

            <p className="divider-flower-light">
              ✿
            </p>

            <h2>
              সৌগত চ্যাটার্জী ও অনুশ্রী মুখার্জী
            </h2>

            <p>
              তোমার উপস্থিতি আমাদের আনন্দকে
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