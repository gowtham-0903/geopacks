import { videos } from '../../config/media';

export default function ProcessVideo({ clip, title }) {
  const original = videos[clip];
  const preview = original.replace('/upload/', '/upload/w_960,q_auto:eco,vc_h264/');
  const poster = original.replace('/upload/', '/upload/so_1,w_960,q_auto/').replace('.mp4', '.jpg');
  return (
    <figure>
      <video autoPlay loop muted playsInline controls preload="metadata" poster={poster} aria-label={title}
        className="aspect-video w-full rounded-2xl bg-ink-900 object-contain shadow-card">
        <source src={preview} type="video/mp4" />
        <source src={original} type="video/mp4" />
      </video>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold text-ink-900">{title}</span>
        <a href={original} target="_blank" rel="noopener noreferrer"
          aria-label={'Open original video — ' + title}
          className="shrink-0 font-medium text-accent-dark underline underline-offset-4">Open video</a>
      </figcaption>
    </figure>
  );
}
