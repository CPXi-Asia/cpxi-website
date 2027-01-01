import { LogoImg } from "./logo-img";

// 34 client logos. The page shows /clients/<slug>.png, a white silhouette
// that globals.css turns dark on the light grounds.
// /clients/color/<slug>.png (full colour, adapted for a dark ground) is kept
// in /public but not used: its white parts would vanish on white.
// `color: false` marks brands with no colour version.
// `tall` marks vertical lockups that get the full cell height, since the
// standard height cap renders them illegibly small.
// `name` is the alt text: the only place crawlers and AI engines can read
// who the clients are.
// Order interleaves categories so no row reads as all-finance.
export const LOGOS: ReadonlyArray<{
  slug: string;
  name: string;
  color?: boolean;
  tall?: boolean;
}> = [
  { slug: "tiger-brokers", name: "Tiger Brokers" },
  { slug: "starbucks", name: "Starbucks" },
  { slug: "canon", name: "Canon" },
  { slug: "ho-bee-land", name: "Ho Bee Land" },
  { slug: "volvo", name: "Volvo" },
  { slug: "cgs", name: "CGS International" },
  { slug: "uol", name: "UOL Group", tall: true },
  { slug: "kate-spade", name: "Kate Spade", color: false },
  { slug: "yanlord", name: "Yanlord", tall: true },
  { slug: "polestar", name: "Polestar", color: false },
  { slug: "unionpay", name: "UnionPay", tall: true },
  { slug: "anessa", name: "Anessa" },
  { slug: "cdl", name: "City Developments Limited", tall: true },
  { slug: "daikin", name: "Daikin" },
  { slug: "spa-esprit", name: "Spa Esprit Group", color: false, tall: true },
  { slug: "cortina-watch", name: "Cortina Watch", tall: true },
  { slug: "sc-global", name: "SC Global Developments", tall: true },
  { slug: "wearnes", name: "Wearnes", color: false, tall: true },
  { slug: "hl-bank", name: "Hong Leong Bank" },
  { slug: "mcl-land", name: "MCL Land", color: false },
  { slug: "puma", name: "Puma", color: false },
  { slug: "guocoland", name: "GuocoLand", color: false },
  { slug: "switzerland", name: "Switzerland Tourism" },
  { slug: "bank-of-china", name: "Bank of China" },
  { slug: "best-denki", name: "BEST Denki" },
  { slug: "skechers", name: "Skechers" },
  { slug: "mount-alvernia", name: "Mount Alvernia Hospital", tall: true },
  { slug: "tsubaki", name: "Tsubaki" },
  { slug: "starlux", name: "STARLUX Airlines", color: false },
  { slug: "grohe", name: "GROHE", tall: true },
  { slug: "singhaiyi", name: "SingHaiyi", tall: true },
  { slug: "fino", name: "Fino" },
  { slug: "american-standard", name: "American Standard" },
  { slug: "yeos", name: "Yeo's" },
];

const logoClass = (tall?: boolean) => (tall ? "lg tl" : "lg");

// The moving row right under the hero. It repeats the names that the wall
// below lists, so screen readers skip it.
export function LogoStrip() {
  const set = (eager: boolean) => (
    <div className="mq-set">
      {LOGOS.map(({ slug, tall }) => (
        <LogoImg key={slug} src={`/clients/${slug}.png`} alt="" className={logoClass(tall)} eager={eager} />
      ))}
    </div>
  );
  return (
    <section className="bd k-white strip" data-motion="">
      <div className="mqw" aria-hidden="true">
        <div className="mq">
          {set(true)}
          <div className="dup">{set(false)}</div>
        </div>
      </div>
      <div className="in">
        <p className="cap">Trusted by leading brands</p>
      </div>
    </section>
  );
}

// The full wall. Wide screens: a grid of cells. Phones: three rows that
// slide, the middle one the other way. The same markup serves both.
const ROWS = [LOGOS.slice(0, 12), LOGOS.slice(12, 23), LOGOS.slice(23)];

export function ClientWall() {
  return (
    <section id="clients" aria-label="Selected clients" className="bd k-paper wallb">
      <div className="in">
        <h2>Trusted by leading brands</h2>
      </div>
      <div className="wall-in">
        <div className="wall" data-motion="">
          {ROWS.map((row, i) => (
            <div key={i} className={`wrow r${i}`}>
              <div className="wr">
                <ul className="wt">
                  {row.map(({ slug, name, tall }) => (
                    <li key={slug}>
                      <LogoImg src={`/clients/${slug}.png`} alt={name} className={logoClass(tall)} />
                    </li>
                  ))}
                </ul>
                <ul className="wt dup" aria-hidden="true">
                  {row.map(({ slug, tall }) => (
                    <li key={slug}>
                      <LogoImg src={`/clients/${slug}.png`} alt="" className={logoClass(tall)} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
