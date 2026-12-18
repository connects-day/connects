# CONNECTS.DAY V1.21 — Discover visual correction

- Homepage Discover layout is restored to the supplied first reference: black editorial canvas, open stage composition, layered feature cards, dark two-column ecosystem tiles, and a narrow right information panel.
- The white/blank ecosystem tile regression is explicitly overridden with scoped homepage CSS.
- Homepage shell and stage are kept flat (no large rounded dashboard container).
- Shared V1.18 stylesheet remains unchanged; the correction is isolated in `public/discover-reference.css`.
- Stylesheet URLs are cache-busted to V1.21.0.
- Obsolete `/login/` directory removed; canonical login page is `/login.html`.
- Supabase production authentication still requires valid project configuration and live deployment verification.
