/**
 * Lightweight animated mini-graphics rendered inside each of the 4 service cards
 * so customers can visually understand each offering at a glance.
 */
export function ServiceMiniGraphic({ id }: { id: string }) {
  switch (id) {
    case 'websites':
      return (
        <div className="svc-gfx svc-gfx--web" aria-hidden="true">
          <div className="svc-gfx__bar">
            <i />
            <i />
            <i />
            <span className="svc-gfx__url">yourshop.com</span>
            <span className="svc-gfx__pulse" />
          </div>
          <div className="svc-gfx__web-body">
            <div className="svc-gfx__hero-block" />
            <div className="svc-gfx__cols">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      );

    case 'ai-messaging':
      return (
        <div className="svc-gfx svc-gfx--chat" aria-hidden="true">
          <div className="svc-gfx__bubble svc-gfx__bubble--in">Price &amp; timing?</div>
          <div className="svc-gfx__bubble svc-gfx__bubble--out">
            <span>Open till 9 PM · Catalog sent</span>
            <span className="svc-gfx__typing">
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>
      );

    case 'smart-catalogs':
      return (
        <div className="svc-gfx svc-gfx--cat" aria-hidden="true">
          <div className="svc-gfx__spread">
            <div className="svc-gfx__page svc-gfx__page--left">
              <span className="svc-gfx__swatch" />
              <span className="svc-gfx__line" />
              <span className="svc-gfx__line svc-gfx__line--sm" />
            </div>
            <div className="svc-gfx__page svc-gfx__page--right">
              <span className="svc-gfx__tag">₹1,450</span>
              <span className="svc-gfx__wa">Order →</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="svc-gfx svc-gfx--ai" aria-hidden="true">
          <div className="svc-gfx__nodes">
            <span className="svc-gfx__node">Shop</span>
            <span className="svc-gfx__wire">
              <i className="svc-gfx__packet" />
            </span>
            <span className="svc-gfx__node svc-gfx__node--core">AI</span>
            <span className="svc-gfx__wire">
              <i className="svc-gfx__packet svc-gfx__packet--2" />
            </span>
            <span className="svc-gfx__node">Done</span>
          </div>
        </div>
      );
  }
}
