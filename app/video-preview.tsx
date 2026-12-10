import Image from "next/image";

export default function VideoPreview() {
  return (
    <section
      aria-label="Video de bienvenida de Kulinaria"
      className="video-preview section-shell"
    >
      <figure className="video-preview__frame">
        <Image
          alt="Portada del video de bienvenida a Kulinaria"
          className="video-preview__image"
          fill
          sizes="(max-width: 700px) 92vw, 520px"
          src="/video.jpg"
        />
        <span aria-hidden="true" className="video-preview__play">
          <svg viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </figure>
    </section>
  );
}
