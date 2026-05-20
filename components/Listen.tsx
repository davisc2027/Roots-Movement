export default function Listen() {
  return (
    <section id="listen" className="py-24 px-12 max-w-[1140px] mx-auto">

      {/* Section header */}
      <div className="mb-14">
        <p
          className="text-[11px] tracking-[4px] uppercase font-semibold mb-2.5"
          style={{ color: "var(--blue-mid)" }}
        >
          Media
        </p>
        <h2
          className="font-bold leading-[1.2] mb-4"
          style={{ fontSize: "clamp(28px, 4vw, 44px)", color: "var(--navy)" }}
        >
          Listen &amp; Watch
        </h2>
        <p
          className="text-base leading-[1.8] max-w-[600px]"
          style={{ color: "rgba(26,45,74,0.72)" }}
        >
          New content rooted in the Word — for believers who want to grow in their
          faith, share it with others, and stay connected to what God is doing in the city.
        </p>
      </div>

      {/* Two-column: Spotify + YouTube */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Spotify */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#1DB954" }}
            >
              <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-[1px] uppercase" style={{ color: "var(--navy)" }}>
              Podcast
            </span>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ boxShadow: "0 8px 48px rgba(26,45,74,0.13)" }}
          >
            <iframe
              src="https://open.spotify.com/embed/show/365hfE69WpwPfGXzGqv1ZC?utm_source=generator"
              width="100%"
              height="352"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ borderRadius: "12px", display: "block" }}
            />
          </div>
        </div>

        {/* YouTube */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#FF0000" }}
            >
              <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-[1px] uppercase" style={{ color: "var(--navy)" }}>
              YouTube
            </span>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ boxShadow: "0 8px 48px rgba(26,45,74,0.13)" }}
          >
            <iframe
              src="https://www.youtube.com/embed?listType=user_uploads&list=RootsMovement-j1v"
              width="100%"
              height="352"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              style={{ borderRadius: "12px", display: "block" }}
            />
          </div>
          <a
            href="https://www.youtube.com/@RootsMovement-j1v"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-[13px] font-semibold tracking-[1px] uppercase transition-colors duration-200"
            style={{ color: "var(--blue-mid)" }}
          >
            View Channel →
          </a>
        </div>

      </div>
    </section>
  );
}
