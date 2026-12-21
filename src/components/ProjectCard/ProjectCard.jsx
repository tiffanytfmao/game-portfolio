import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { playCardHover } from '../../sounds/AudioManager'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, index = 0, style = {} }) {
  const cardRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const animate = visible && !reducedMotion
  const showVideo = project.video && animate && !videoFailed

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  function handleMouseEnter() {
    playCardHover()
    cardRef.current?.classList.add(styles.hovered)
  }
  function handleMouseLeave() {
    cardRef.current?.classList.remove(styles.hovered)
  }

  return (
    <Link
      to={`/projects/${project.id}`}
      style={{ textDecoration: 'none' }}
    >
    <article
      ref={cardRef}
      className={styles.card}
      style={{
        '--delay': `${index * 80}ms`,
        ...style,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Thumbnail */}
      <div className={styles.thumb} data-project={project.id} data-animate={animate}>
        {showVideo ? (
          <video
            className={styles.thumbVideo}
            src={project.video}
            // Stands in until the first frame decodes — which on a phone is
            // the whole wait, not an instant — and remains the picture if
            // autoplay is refused (iOS Low Power Mode) or decoding fails.
            poster={project.poster || project.image}
            onError={() => setVideoFailed(true)}
            preload="metadata"
            // A looping thumbnail is decoration; the card's title and tags
            // carry the meaning, so under reduced motion it holds on the
            // first frame instead.
            autoPlay={!reducedMotion}
            loop
            muted
            playsInline
            aria-hidden="true"
          />
        ) : project.id === 'astrocade-creation' ? (
          <div className={styles.astro}>
            <img src={project.image} alt="" />
            <img src={project.image} alt="" />
          </div>
        ) : project.image || project.poster ? (
          <img className={styles.thumbVideo} src={project.image || project.poster} alt="" />
        ) : (
          <div className={styles.thumbPlaceholder}>
            <span className={styles.thumbIcon}>{'✦'}</span>
          </div>
        )}
        {project.id === 'palbits' && animate && (
          <svg className={styles.rays} viewBox="0 0 160 100" aria-hidden="true">
            <path d="M45 62l-5 -4 M50 60l-2 -7 M55 59l2 -5"/>
            <path d="M109 61l-2 -5 M114 61l2 -7 M119 63l5 -4"/>
          </svg>
        )}
        <div className={styles.thumbOverlay}>
          <span className={styles.viewLabel}>View project</span>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        {project.locked && <p className={styles.award}>Password required</p>}
        {project.award && (
          <p className={styles.award}>
            <span className={styles.awardStar} aria-hidden="true">★</span>
            {project.award}
          </p>
        )}
        <p className={styles.desc}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Polaroid stamp decoration */}
      <div className={styles.stamp} aria-hidden="true">✦</div>
    </article>
    </Link>
  )
}
