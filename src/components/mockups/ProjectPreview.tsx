import { Bars, Kpis, LineChart, Rows, Window } from './MockupKit';

/**
 * Designed UI previews for each concept project. Every figure is illustrative sample data.
 * `view` picks which screen of the concept to show (detail pages show several).
 */
export function ProjectPreview({ slug, view = 0 }: { slug: string; view?: number }) {
  switch (slug) {
    case 'cafepulse':
      return view === 0 ? <CafeOverview /> : <CafeMenu />;
    case 'ledgerlens':
      return view === 0 ? <LedgerOverview /> : <LedgerCompare />;
    case 'retailorbit':
      return view === 0 ? <RetailForecast /> : <RetailStores />;
    case 'visioncheck':
      return view === 0 ? <VisionInspect /> : <VisionBatch />;
    case 'hospitality-one':
      return view === 0 ? <HospitalitySite /> : <HospitalityAdmin />;
    default:
      return null;
  }
}

function CafeOverview() {
  return (
    <Window title="CafePulse · Overview">
      <Kpis
        items={[
          { label: 'Revenue (7d)', value: '₹2.48L' },
          { label: 'Orders', value: '3,912' },
          { label: 'Avg. ticket', value: '₹386' },
        ]}
      />
      <LineChart label="Revenue by day vs previous week" a={[28, 31, 30, 36, 42, 55, 49]} b={[26, 29, 31, 33, 38, 47, 45]} />
      <div className="mk-split">
        <Bars label="Top items" items={[['Cold brew', 412], ['Cappuccino', 368], ['Croissant', 251], ['Bagel', 174]]} />
        <div className="mk-stock">
          <span className="mk-caption">Stock levels</span>
          {[
            ['Oat milk', 22],
            ['Espresso beans', 64],
            ['Croissant dough', 38],
          ].map(([n, v]) => (
            <div className="mk-stock__row" key={n as string}>
              <span>{n}</span>
              <span className="mk-meter">
                <i style={{ width: `${v}%` }} className={(v as number) < 30 ? 'is-low' : ''} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

function CafeMenu() {
  return (
    <Window title="CafePulse · Menu performance">
      <Bars
        label="Margin contribution by item (₹ ’000)"
        items={[['Cold brew', 86], ['Cappuccino', 71], ['Avocado toast', 54], ['Croissant', 43], ['Matcha latte', 39], ['Bagel', 22]]}
      />
      <Rows
        rows={[
          ['07:00–10:00', 'Morning rush · 38% of orders', 'Peak'],
          ['12:00–14:00', 'Lunch · 27% of orders', 'High'],
          ['15:00–17:00', 'Slow window · promo candidate', 'Review'],
        ]}
      />
    </Window>
  );
}

function LedgerOverview() {
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
  const inc = [62, 68, 64, 75, 81, 79];
  const exp = [48, 50, 53, 55, 57, 60];
  return (
    <Window title="LedgerLens · Financial summary">
      <Kpis
        items={[
          { label: 'Revenue (H1)', value: '₹4.29Cr' },
          { label: 'Expenses', value: '₹3.23Cr' },
          { label: 'Net margin', value: '24.7%' },
        ]}
      />
      <div className="mk-columns" role="img" aria-label="Income versus expenses by month (sample data)">
        {months.map((m, i) => (
          <div className="mk-col" key={m}>
            <span className="mk-col__bars">
              <i style={{ height: `${inc[i]}%`, animationDelay: `${i * 60}ms` }} />
              <i className="is-b" style={{ height: `${exp[i]}%`, animationDelay: `${i * 60 + 30}ms` }} />
            </span>
            <span className="mk-col__label">{m}</span>
          </div>
        ))}
      </div>
      <div className="mk-legend">
        <span><i className="mk-dot" /> Income</span>
        <span><i className="mk-dot mk-dot--b" /> Expenses</span>
      </div>
    </Window>
  );
}

function LedgerCompare() {
  return (
    <Window title="LedgerLens · Period comparison">
      <div className="mk-chips">
        <span className="is-on">MoM</span>
        <span>QoQ</span>
        <span>YoY</span>
      </div>
      <Rows
        rows={[
          ['Payroll', '₹18.2L → ₹18.9L', '+3.8%'],
          ['Software & tools', '₹2.1L → ₹1.7L', '−19%'],
          ['Rent & utilities', '₹4.4L → ₹4.4L', '0%'],
          ['Travel', '₹0.9L → ₹1.6L', 'Review'],
        ]}
      />
      <LineChart label="Cash position" a={[42, 44, 41, 47, 52, 50, 56, 59]} height={90} />
    </Window>
  );
}

function RetailForecast() {
  return (
    <Window title="RetailOrbit · Demand forecast">
      <Kpis
        items={[
          { label: 'SKU', value: 'Denim jacket' },
          { label: 'Next 4 wks', value: '1,140 units' },
          { label: 'Suggested order', value: '380' },
        ]}
      />
      <LineChart
        label="Weekly units · actual vs forecast (with range)"
        a={[210, 228, 236, 251, 244, 266, 281]}
        b={[205, 224, 240, 248, 255, 268, 279]}
        band
      />
    </Window>
  );
}

function RetailStores() {
  return (
    <Window title="RetailOrbit · Store comparison">
      <Bars label="Sell-through by store (%)" items={[['Indiranagar', 78], ['Koramangala', 74], ['Whitefield', 66], ['Jayanagar', 61], ['HSR Layout', 57]]} />
      <Rows
        rows={[
          ['Low stock', '9 SKUs below 7 days of cover', 'Reorder'],
          ['Overstock', '4 SKUs above 60 days of cover', 'Review'],
        ]}
      />
    </Window>
  );
}

function VisionInspect() {
  return (
    <Window title="VisionCheck · Inspection" tag="Demo">
      <div className="mk-vision">
        <div className="mk-vision__img" role="img" aria-label="Illustrated circuit board with detection boxes (demo)">
          <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
            <rect width="200" height="140" fill="#11212D" />
            <rect x="22" y="18" width="156" height="104" rx="6" fill="#253745" stroke="#4A5C6A" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M30 ${30 + i * 15} H${90 + (i % 3) * 20} V${36 + i * 13}`} stroke="#4A5C6A" fill="none" strokeWidth="1.4" />
            ))}
            <rect x="104" y="38" width="44" height="34" rx="3" fill="#06141B" stroke="#9BA8AB" strokeWidth=".8" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={106 + i * 8.5} y="76" width="4" height="8" fill="#9BA8AB" />
            ))}
            <circle cx="60" cy="96" r="7" fill="#4A5C6A" />
            <circle cx="152" cy="100" r="3" fill="#CCD0CF" />
            <rect x="98" y="32" width="56" height="58" fill="none" stroke="#CCD0CF" strokeWidth="1.2" className="mk-box" />
            <rect x="143" y="91" width="18" height="18" fill="none" stroke="#CCD0CF" strokeWidth="1.2" strokeDasharray="3 2" className="mk-box" />
            <text x="98" y="28" fill="#CCD0CF" fontSize="7" fontFamily="monospace">chip · 0.98</text>
            <text x="120" y="118" fill="#CCD0CF" fontSize="7" fontFamily="monospace">defect? · 0.71</text>
          </svg>
        </div>
        <div className="mk-vision__out">
          <span className="mk-caption">Classification</span>
          <strong className="mk-verdict">Review</strong>
          {[
            ['Solder defect', 71],
            ['Pass', 24],
            ['Missing part', 5],
          ].map(([n, v]) => (
            <div className="mk-conf" key={n as string}>
              <span>{n}</span>
              <span className="mk-meter">
                <i style={{ width: `${v}%` }} />
              </span>
              <span className="mk-conf__v">{v}%</span>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

function VisionBatch() {
  return (
    <Window title="VisionCheck · Batch results" tag="Demo">
      <Kpis
        items={[
          { label: 'Images', value: '500' },
          { label: 'Pass', value: '462' },
          { label: 'Flagged', value: '38' },
        ]}
      />
      <Rows
        rows={[
          ['IMG_0412.jpg', 'Pass · 0.97', 'Pass'],
          ['IMG_0413.jpg', 'Solder defect · 0.82', 'Review'],
          ['IMG_0414.jpg', 'Pass · 0.94', 'Pass'],
          ['IMG_0415.jpg', 'Missing part · 0.66', 'Review'],
        ]}
      />
    </Window>
  );
}

function HospitalitySite() {
  return (
    <Window title="emberandoak.example · Restaurant site" tag="Concept">
      <div className="mk-site">
        <div className="mk-site__hero">
          <span className="mk-caption">Fictional restaurant</span>
          <strong>Ember &amp; Oak</strong>
          <span className="muted">Wood-fired kitchen · Open 12–11 PM</span>
        </div>
        <div className="mk-site__book">
          <span className="mk-caption">Reserve a table</span>
          <div className="mk-chips">
            <span>2</span>
            <span className="is-on">4</span>
            <span>6</span>
            <span>8+</span>
          </div>
          <div className="mk-chips mk-chips--time">
            <span>19:00</span>
            <span className="is-on">19:30</span>
            <span>20:00</span>
            <span>20:30</span>
          </div>
          <span className="mk-cta">Request booking</span>
        </div>
      </div>
      <Rows
        rows={[
          ['Charred broccoli', 'Starters · Vegan', '₹420'],
          ['Smoked paneer tikka', 'Mains · Vegetarian', '₹560'],
        ]}
      />
    </Window>
  );
}

function HospitalityAdmin() {
  return (
    <Window title="Hospitality One · Admin" tag="Concept">
      <Kpis
        items={[
          { label: 'Bookings today', value: '42' },
          { label: 'Covers', value: '156' },
          { label: 'Waitlist', value: '5' },
        ]}
      />
      <Rows
        rows={[
          ['19:00 · Mehta', 'Party of 4 · Window', 'Confirmed'],
          ['19:30 · Fernandes', 'Party of 2 · Bar', 'Confirmed'],
          ['20:00 · Kapoor', 'Party of 8 · Private', 'Pending'],
        ]}
      />
    </Window>
  );
}
