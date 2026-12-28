'use client';

import { useEffect, useRef, useState } from 'react';
import type { SoftwareApp } from './apps';
import styles from './page.module.css';

/* One app: its video, three points and its buttons. Videos have music, so
   nothing plays until it is clicked, and starting one stops any other. */
export default function AppSection({ app, light, flip }: { app: SoftwareApp; light: boolean; flip: boolean }) {
  const [playing, setPlaying] = useState<'film' | 'tour' | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const clip = playing === 'tour' && app.tour ? app.tour : app.film;
  /* The small picture under the video offers the one that is not up there */
  const other = playing === 'tour' ? app.film : app.tour;

  useEffect(() => {
    if (!playing) return;
    /* Called here, still inside the visitor's click: phones refuse to start a
       video with sound from the autoPlay attribute alone. */
    videoRef.current?.play().catch(() => { /* the controls are there to start it */ });
    videoRef.current?.focus({ preventScroll: true });
    /* Bring the video out from under the menu and its hanging logo */
    const box = boxRef.current?.getBoundingClientRect();
    if (box && (box.top < 140 || box.bottom > window.innerHeight)) {
      window.scrollBy({ top: box.top - 140, behavior: 'smooth' });
    }
  }, [playing]);

  function stopOthers() {
    document.querySelectorAll<HTMLVideoElement>('video[data-software-video]').forEach((video) => {
      if (video !== videoRef.current) video.pause();
    });
  }

  return (
    <section id={app.id} className={`${styles.app} ${light ? styles.light : styles.dark}`} aria-labelledby={`${app.id}-heading`}>
      <div className={`wrap ${styles.appGrid} ${flip ? styles.flip : ''}`}>
        <div>
          <div ref={boxRef} className={styles.video}>
            {playing ? (
              <video
                key={clip.src}
                ref={videoRef}
                data-software-video
                src={clip.src}
                poster={clip.poster}
                aria-label={`${app.name} ${playing === 'tour' ? 'tour' : 'video'}`}
                controls playsInline
                onPlay={stopOthers}
                onEnded={() => setPlaying(null)}
              />
            ) : (
              <button type="button" className={styles.cover} style={{ backgroundImage: `url(${app.film.poster})` }}
                onClick={() => setPlaying('film')} aria-label={app.film.label}>
                <span className={styles.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <span className={styles.length} aria-hidden="true">{app.film.length}</span>
              </button>
            )}
          </div>
          {other && (
            <button type="button" className={styles.second}
              onClick={() => setPlaying(playing === 'tour' ? 'film' : 'tour')}>
              <span className={styles.secondPicture} style={{ backgroundImage: `url(${other.poster})` }} aria-hidden="true">
                <span className={styles.secondPlay}>
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </span>
              <span className={styles.secondText}>
                <strong>{playing === 'tour' ? 'Watch the short video' : 'Take the full tour'}</strong>
                <span>{other.length}</span>
              </span>
            </button>
          )}
        </div>

        <div>
          <p className="eyebrow">{app.name}</p>
          <h2 id={`${app.id}-heading`}>{app.headline[0]}<br />{app.headline[1]}</h2>
          <p className={styles.line}>{app.line}</p>
          <ul className={styles.points}>{app.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <div className={styles.actions}>
            {app.demo && (
              <a className="btn btn-signal" href={app.demo} target="_blank" rel="noopener noreferrer"
                aria-label={`Try the ${app.name} demo (opens in a new tab)`}>
                Try the demo <span aria-hidden="true">↗</span>
              </a>
            )}
            {!app.demo && <span className={styles.soon}>Demo coming soon</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
