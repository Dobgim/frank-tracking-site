// PartnersMarquee.jsx – Animated scrolling partnerships strip with real logos
const PARTNERS = [
  { name: "FedEx",          logo: "https://logo.clearbit.com/fedex.com" },
  { name: "USPS",           logo: "https://logo.clearbit.com/usps.com" },
  { name: "UPS",            logo: "https://logo.clearbit.com/ups.com" },
  { name: "DHL",            logo: "https://logo.clearbit.com/dhl.com" },
  { name: "Maersk",         logo: "https://logo.clearbit.com/maersk.com" },
  { name: "MSC",            logo: "https://logo.clearbit.com/msc.com" },
  { name: "CMA CGM",        logo: "https://logo.clearbit.com/cmacgm-group.com" },
  { name: "Hapag-Lloyd",    logo: "https://logo.clearbit.com/hapag-lloyd.com" },
  { name: "DB Schenker",    logo: "https://logo.clearbit.com/dbschenker.com" },
  { name: "Kuehne+Nagel",   logo: "https://logo.clearbit.com/kuehne-nagel.com" },
  { name: "TNT",            logo: "https://logo.clearbit.com/tnt.com" },
  { name: "Geodis",         logo: "https://logo.clearbit.com/geodis.com" },
  { name: "CEVA Logistics", logo: "https://logo.clearbit.com/cevalogistics.com" },
  { name: "XPO Logistics",  logo: "https://logo.clearbit.com/xpo.com" },
  { name: "Agility",        logo: "https://logo.clearbit.com/agility.com" },
  { name: "Bolloré",        logo: "https://logo.clearbit.com/bollore.com" },
  { name: "Evergreen",      logo: "https://logo.clearbit.com/evergreen-marine.com" },
  { name: "Yang Ming",      logo: "https://logo.clearbit.com/yangming.com" },
  { name: "Rhenus",         logo: "https://logo.clearbit.com/rhenus.com" },
  { name: "DSV",            logo: "https://logo.clearbit.com/dsv.com" },
];

function PartnerCard({ name, logo, duplicate }) {
  return (
    <li className="pm-card" aria-hidden={duplicate}>
      <span className="pm-logo-wrap">
        <img
          src={logo}
          alt={`${name} logo`}
          className="pm-logo-img"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.parentElement.classList.add("pm-logo-wrap--failed");
          }}
        />
        <span className={`pm-logo-fallback${name === "FedEx" ? " pm-logo-fallback--fedex" : ""}`}>
          {name === "FedEx" ? (
            <>
              Fed<span>Ex</span>
            </>
          ) : (
            name
          )}
        </span>
      </span>
    </li>
  );
}

function PartnerTrack({ partners, direction = "left" }) {
  const doubled = [...partners, ...partners];
  return (
    <div className="pm-wrapper" aria-label="Partner logos">
      <ul className={`pm-track pm-track--${direction}`}>
        {doubled.map((partner, index) => (
          <PartnerCard
            key={`${partner.name}-${index}`}
            {...partner}
            duplicate={index >= partners.length}
          />
        ))}
      </ul>
    </div>
  );
}

export default function PartnersMarquee() {
  return (
    <section id="partners-marquee" aria-labelledby="partners-title">
      <div className="pm-header">
        <div className="pm-heading-mark" aria-hidden="true">
          <span />
          <i className="bi bi-shield-check" />
          <span />
        </div>
        <h2 id="partners-title" className="pm-title">
          <span>Trusted</span> <strong>Partners</strong>
        </h2>
      </div>
      <PartnerTrack partners={PARTNERS} direction="right" />
    </section>
  );
}
