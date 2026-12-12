const mapUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=-98.31%2C18.94%2C-98.26%2C19.00&layer=mapnik";
const mapPageUrl =
  "https://www.openstreetmap.org/#map=14/18.97156/-98.28354";

export default function AllianceMap() {
  return (
    <section
      aria-labelledby="alliance-map-title"
      className="alliance-map section-shell"
      id="alianzas"
    >
      <div className="alliance-map__content">
        <p className="alliance-map__eyebrow">Gimnasios hermanos · Red estratégica</p>
        <h2 id="alliance-map-title">Alianzas que impulsan tu rendimiento.</h2>
        <p className="alliance-map__description">
          Más de 15 gimnasios partners unidos por una misma visión de comunidad
          y alto desempeño. Además de nuestro servicio a domicilio, puedes
          elegir cualquiera de estas sedes como punto de entrega para recoger tus
          pedidos Kulinaria.
        </p>
        <div className="alliance-map__actions">
          <a
            className="button alliance-map__primary"
            href={mapPageUrl}
            rel="noreferrer"
            target="_blank"
          >
            Explorar sedes
            <span aria-hidden="true">→</span>
          </a>
          <a
            className="alliance-map__secondary"
            href="mailto:Equipo@kulinariamx.com?subject=Afiliar%20gimnasio"
          >
            Afiliar gimnasio
          </a>
        </div>
      </div>

      <div className="alliance-map__map">
        <iframe
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={mapUrl}
          title="Mapa de OpenStreetMap de Puebla y la zona Angelópolis"
        />
        <a
          aria-label="Abrir el mapa de Puebla en OpenStreetMap"
          className="alliance-map__expand"
          href={mapPageUrl}
          rel="noreferrer"
          target="_blank"
        >
          Ver mapa
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
