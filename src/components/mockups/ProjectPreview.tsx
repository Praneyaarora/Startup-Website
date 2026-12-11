import { Bars, Kpis, Rows, Window } from './MockupKit';

/**
 * Clean, easy-to-understand UI previews for each service example.
 * All numbers and messages shown are sample data.
 */
export function ProjectPreview({ slug, view = 0 }: { slug: string; view?: number }) {
  switch (slug) {
    case 'hospitality-one':
      return view === 0 ? <WebsitePreview /> : <WebsiteAdmin />;
    case 'cafepulse':
      return view === 0 ? <MessagingAiPreview /> : <MessagingStats />;
    case 'retailorbit':
      return view === 0 ? <CatalogPreview /> : <CatalogCategories />;
    case 'ledgerlens':
      return view === 0 ? <LocalAiPreview /> : <LocalAiSummary />;
    default:
      return null;
  }
}

function WebsitePreview() {
  return (
    <Window title="yourbusiness.com · Website & Booking" tag="Example">
      <div className="mk-site">
        <div className="mk-site__hero">
          <span className="mk-caption">Clean business site</span>
          <strong>Studio &amp; Storefront</strong>
          <span className="muted">Fast mobile site · Clear services &amp; booking</span>
        </div>
        <div className="mk-site__book">
          <span className="mk-caption">Quick appointment</span>
          <div className="mk-chips">
            <span>Mon</span>
            <span className="is-on">Tue</span>
            <span>Wed</span>
            <span>Thu</span>
          </div>
          <div className="mk-chips mk-chips--time">
            <span>11:00</span>
            <span className="is-on">16:30</span>
            <span>18:00</span>
          </div>
          <span className="mk-cta">Book slot</span>
        </div>
      </div>
      <Rows
        rows={[
          ['Static Business Site', 'Fast load, contact & map', '3–5 days'],
          ['Dynamic Portal', 'Bookings, orders & admin panel', 'Custom'],
        ]}
      />
    </Window>
  );
}

function WebsiteAdmin() {
  return (
    <Window title="Admin Panel · Bookings & Enquiries" tag="Example">
      <Kpis
        items={[
          { label: 'New enquiries', value: '18' },
          { label: 'Bookings today', value: '12' },
          { label: 'Page speed', value: '0.8s' },
        ]}
      />
      <Rows
        rows={[
          ['11:00 · Aarav S.', 'Website consultation', 'Confirmed'],
          ['14:30 · Priya M.', 'Service booking', 'Confirmed'],
          ['17:00 · Rohan K.', 'Catalog enquiry', 'Pending'],
        ]}
      />
    </Window>
  );
}

function MessagingAiPreview() {
  return (
    <Window title="AI Inbox · WhatsApp & Instagram" tag="Example">
      <Kpis
        items={[
          { label: 'Avg. reply', value: '4 sec' },
          { label: 'Chats today', value: '84' },
          { label: 'Leads saved', value: '29' },
        ]}
      />
      <Rows
        rows={[
          ['WhatsApp · +91 98•••12', '“Do you deliver in Sector 14? Price?”', 'Replied + Menu sent'],
          ['Instagram DM · @ananya', '“Is the festive pack still available?”', 'Booked · ₹1,450'],
          ['WhatsApp · +91 97•••45', '“Book 2 slots for Saturday 5 PM”', 'Confirmed'],
        ]}
      />
    </Window>
  );
}

function MessagingStats() {
  return (
    <Window title="WhatsApp & IG · Daily Breakdown" tag="Example">
      <Bars
        label="Handled automatically by AI"
        items={[
          ['Price & menu questions', 94],
          ['Location & timings', 98],
          ['Booking requests', 82],
          ['Order status checks', 89],
        ]}
      />
      <Rows
        rows={[
          ['After-hours replies', '9 PM – 9 AM inquiries saved automatically', 'Active'],
          ['Owner handoff', 'Complex requests forwarded to your phone', 'Instant'],
        ]}
      />
    </Window>
  );
}

function CatalogPreview() {
  return (
    <Window title="Smart Catalog · Digital Magazine" tag="Example">
      <Kpis
        items={[
          { label: 'Items listed', value: '48' },
          { label: 'Opens cleanly', value: '1.1s' },
          { label: 'Order action', value: '1-tap WA' },
        ]}
      />
      <Rows
        rows={[
          ['01 · Festive Gift Box', 'Clean photo + price + specs', 'Order on WhatsApp'],
          ['02 · Signature Collection', 'Interactive magazine spread', 'Order on WhatsApp'],
          ['03 · Custom Bulk Pack', 'Instant quote request button', 'Enquire'],
        ]}
      />
    </Window>
  );
}

function CatalogCategories() {
  return (
    <Window title="Catalog Analytics · Customer Interest" tag="Example">
      <Bars
        label="Most viewed catalog pages"
        items={[
          ['New Arrivals', 91],
          ['Best Sellers', 84],
          ['Combo Offers', 69],
          ['Custom Orders', 52],
        ]}
      />
    </Window>
  );
}

function LocalAiPreview() {
  return (
    <Window title="Local Business AI · Daily Assistant" tag="Example">
      <Kpis
        items={[
          { label: 'Tasks automated', value: '36 / day' },
          { label: 'Follow-ups sent', value: '24' },
          { label: 'Hours saved', value: '~2.5 hrs' },
        ]}
      />
      <Rows
        rows={[
          ['Bill & invoice reader', 'Reads uploaded bills into daily sheet', 'Done'],
          ['Appointment reminder', 'Morning WhatsApp alerts for today', 'Sent (14)'],
          ['FAQ & policy helper', 'Answers staff & customer questions', 'Online'],
        ]}
      />
    </Window>
  );
}

function LocalAiSummary() {
  return (
    <Window title="Evening Summary · Sample Report" tag="Example">
      <Rows
        rows={[
          ['Total enquiries', '41 across WhatsApp, IG & website', '+18%'],
          ['Confirmed orders', '19 orders · ₹34,200 total', 'Tracked'],
          ['Pending follow-ups', '5 quotes scheduled for tomorrow 10 AM', 'Queued'],
        ]}
      />
    </Window>
  );
}
