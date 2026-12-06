'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '@/lib/LanguageContext';
import { workProjects, type WorkFilm } from '@/lib/featured-work';
import styles from './FeaturedWorkStokt.module.css';

const coverSizes = {
  wide: '(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc(66.667vw - 59.333px), (max-width: 1392px) calc(66.667vw - 80.667px), 848px',
  narrow: '(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc(33.333vw - 38.667px), (max-width: 1392px) calc(33.333vw - 49.333px), 415px',
};
const instagramUrl = (film: WorkFilm) => `https://www.instagram.com/reel/${film.id}/`;
const copy = {
  en: {
    tag: '[ Selected Projects ]', heading: 'Featured Work', watch: 'Watch project',
    films: 'films', film: 'film', close: 'Close project', project: 'Selected project',
    previous: 'Previous film', next: 'Next film', loading: 'Loading film…',
    error: 'This film could not be loaded.', retry: 'Try again',
    instagram: 'View original on Instagram', newTab: 'opens in a new tab',
    results: 'Campaign results', about: 'About the project', chooseFilm: 'Choose a film',
  },
  fr: {
    tag: '[ Projets Sélectionnés ]', heading: 'Nos Réalisations', watch: 'Voir le projet',
    films: 'films', film: 'film', close: 'Fermer le projet', project: 'Projet sélectionné',
    previous: 'Film précédent', next: 'Film suivant', loading: 'Chargement du film…',
    error: 'Ce film n’a pas pu être chargé.', retry: 'Réessayer',
    instagram: 'Voir l’original sur Instagram', newTab: 's’ouvre dans un nouvel onglet',
    results: 'Résultats de campagne', about: 'À propos du projet', chooseFilm: 'Choisir un film',
  },
};
type GalleryCopy = (typeof copy)['en'];
type Selection = { project: number; film: number };

function PlayIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 5 11 7-11 7V5Z" /></svg>;
}

export default function FeaturedWork() {
  const { lang } = useLanguage();
  const [selection, setSelection] = useState<Selection | null>(null);
  const reducedMotion = useReducedMotion();
  const t = copy[lang];

  return (
    <section id="featured-work" className={styles.section} aria-labelledby="featured-work-heading">
      <div className={styles.container}>
        <div className={styles.headingRow}>
          <p className={styles.eyebrow}>{t.tag}</p>
          <h2 id="featured-work-heading" className={styles.heading}>{t.heading}</h2>
        </div>
        <div className={styles.grid}>
          {workProjects.map((project, index) => (
            <button key={project.id} className={`${styles.card} ${project.wide ? styles.wide : styles.narrow}`}
              aria-label={`${t.watch}: ${project.name}, ${project.films.length} ${project.films.length === 1 ? t.film : t.films}${project.results ? `, ${project.results.map((result) => `${result.value[lang]} ${result.label[lang]}`).join(', ')}` : ''}`}
              aria-haspopup="dialog" onClick={() => setSelection({ project: index, film: 0 })}>
              <Image src={project.cover} alt="" fill sizes={coverSizes[project.wide ? 'wide' : 'narrow']} className={styles.cover} style={{ objectPosition: project.coverPosition }} />
              <span className={styles.shade} />
              <span className={styles.count}>{String(project.films.length).padStart(2, '0')} {project.films.length === 1 ? t.film : t.films}</span>
              <span className={styles.play}><PlayIcon /></span>
              <span className={styles.cardInfo}>
                <span className={styles.category}>{project.category[lang]}</span>
                <span className={styles.brand}>{project.name}</span>
                {project.results && <span className={styles.cardResults} aria-hidden="true">
                  {project.results.map((result) => (
                    <span key={result.label.en}>
                      <span className={styles.cardResultValue}>{result.value[lang]}</span>
                      <span className={styles.cardResultLabel}>{result.label[lang]}</span>
                    </span>
                  ))}
                </span>}
                <span className={styles.watch}>{t.watch} <span aria-hidden="true">↗</span></span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selection !== null && <ProjectGallery key="work-gallery" projectIndex={selection.project} filmIndex={selection.film}
            onSelect={setSelection} onClose={() => setSelection(null)} reducedMotion={!!reducedMotion} />}
        </AnimatePresence>, document.body,
      )}
    </section>
  );
}

function ProjectGallery({ projectIndex, filmIndex, onSelect, onClose, reducedMotion }: {
  projectIndex: number; filmIndex: number; onSelect: (selection: Selection) => void;
  onClose: () => void; reducedMotion: boolean;
}) {
  const { lang } = useLanguage();
  const t = copy[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const project = workProjects[projectIndex];
  const film = project.films[filmIndex];
  const close = () => { videoRef.current?.pause(); onClose(); };
  const selectFilm = (index: number) => {
    if (index === filmIndex) return;
    videoRef.current?.pause();
    onSelect({ project: projectIndex, film: index });
  };
  const changeFilm = (direction: number) => selectFilm((filmIndex + direction + project.films.length) % project.films.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.dialog ref={dialogRef} className={styles.dialog} aria-labelledby="work-gallery-heading"
      initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
      }}
      onKeyDown={(event) => {
        const target = event.target as HTMLElement;
        if (target.closest('video') || event.altKey || event.ctrlKey || event.metaKey || project.films.length < 2) return;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); changeFilm(event.key === 'ArrowRight' ? 1 : -1); }
      }}>
      <header className={styles.galleryHeader}>
        <span className={styles.eyebrow}><span className={styles.projectDot} aria-hidden="true" />{t.project}</span>
        <button autoFocus className={styles.close} aria-label={t.close} onClick={close}>✕</button>
      </header>
      <div className={styles.galleryBody}>
        <section className={styles.projectSummary} aria-labelledby="work-gallery-heading">
          <p className={styles.eyebrow}>{project.category[lang]}</p>
          <h3 id="work-gallery-heading" className={styles.projectTitle}>{project.name}</h3>
          <p className={styles.deliverables}>{String(project.films.length).padStart(2, '0')} {project.films.length === 1 ? t.film : t.films}</p>
          {project.results && <section className={styles.outcomes} aria-label={t.results}>
            <p className={styles.eyebrow}>{t.results}</p>
            <dl className={styles.results}>
              {project.results.map((result) => (
                <div key={result.label.en}>
                  <dt>{result.label[lang]}</dt>
                  <dd>{result.value[lang]}</dd>
                </div>
              ))}
            </dl>
          </section>}
        </section>
        <div className={styles.mediaColumn}>
          <div className={styles.stage}>
            <FilmPlayer key={film.id} film={film} title={film.title[lang]} t={t} reducedMotion={reducedMotion}
              videoRef={videoRef} muted={muted} onMutedChange={setMuted} />
          </div>
          <div className={styles.filmCaption}>
            <p className={styles.filmTitle} aria-live="polite">{film.title[lang]}</p>
            {project.films.length > 1 && <div className={styles.arrows}>
              <button aria-label={t.previous} onClick={() => changeFilm(-1)}>←</button>
              <span className={styles.filmCount}>{filmIndex + 1} / {project.films.length}</span>
              <button aria-label={t.next} onClick={() => changeFilm(1)}>→</button>
            </div>}
          </div>
          {project.films.length > 1 && <div className={styles.playlist} role="group" aria-label={t.chooseFilm}>
            {project.films.map((item, index) => (
              <button key={item.id} className={styles.playlistItem} aria-pressed={filmIndex === index}
                aria-label={`${item.title[lang]}, ${item.duration}`} onClick={() => selectFilm(index)}>
                <span className={styles.thumbnail}><Image src={item.poster} alt="" fill sizes="44px" /></span>
                <span className={styles.playlistText}><span>{item.title[lang]}</span><small>{item.duration}</small></span>
              </button>
            ))}
          </div>}
        </div>
        <div className={styles.projectNotes}>
          <p className={styles.eyebrow}>{t.about}</p>
          <p className={styles.description}>{project.description[lang]}</p>
          <a className={styles.instagramLink} href={instagramUrl(film)} target="_blank" rel="noopener noreferrer"
            aria-label={`${t.instagram}: ${film.title[lang]} (${t.newTab})`} onClick={() => videoRef.current?.pause()}>
            {t.instagram}<span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </motion.dialog>
  );
}

function FilmPlayer({ film, title, t, reducedMotion, videoRef, muted, onMutedChange }: {
  film: WorkFilm; title: string; t: GalleryCopy; reducedMotion: boolean; videoRef: RefObject<HTMLVideoElement | null>;
  muted: boolean; onMutedChange: (muted: boolean) => void;
}) {
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  return (
    <motion.div className={`${styles.film} ${failed ? styles.failedFilm : ''}`} initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.18 }}>
      <video key={attempt} ref={videoRef} src={film.src} poster={film.poster} aria-label={title} controls playsInline autoPlay muted={muted} preload="metadata"
        onLoadedData={() => setLoading(false)} onCanPlay={() => setLoading(false)} onWaiting={() => setLoading(true)}
        onError={() => { setLoading(false); setFailed(true); }} onVolumeChange={(event) => onMutedChange(event.currentTarget.muted)} />
      {loading && <span className={styles.loading} role="status">{t.loading}</span>}
      {failed && <div className={styles.playerError} role="alert">
        <p>{t.error}</p>
        <button onClick={() => { setFailed(false); setLoading(true); setAttempt((value) => value + 1); }}>{t.retry}</button>
        <a href={instagramUrl(film)} target="_blank" rel="noopener noreferrer"
          aria-label={`${t.instagram}: ${title} (${t.newTab})`}>{t.instagram} ↗</a>
      </div>}
    </motion.div>
  );
}
