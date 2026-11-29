// src/components/RSVP.tsx
import React, { useState } from "react";
import { Check } from "lucide-react";
import { weddingData } from "@/data/weddingData";

export function RSVP() {
  const [attending, setAttending] = useState<boolean>(true);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [selectedFunctions, setSelectedFunctions] = useState<string[]>([
    "Haldi",
    "Mehndi",
    "Sangeet",
    "Wedding",
    "Reception",
  ]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const functionsList = ["Haldi", "Mehndi", "Sangeet", "Wedding", "Reception"];

  const toggleFunction = (fn: string) => {
    setSelectedFunctions(
      (prev) => (prev.includes(fn) ? prev.filter((item) => item !== fn) : [...prev, fn]),
      prev.includes(fn) ? prev.filter((item) => item !== fn) : [...prev, fn],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (attending && selectedFunctions.length === 0) {
      setErrorMessage("Please select at least one celebration.");
      return;
    }

    setIsLoading(true);

    const payload = {
      attending,
      name,
      name: name.trim(),
      guests,
      countryCode,
      mobile,
      mobile: mobile.trim(),
      functions: attending ? selectedFunctions : [],
      date: new Date().toISOString(),
    };

    // Save to local storage as offline / graceful fallback
    try {
      localStorage.setItem("wedding_rsvp", JSON.stringify(payload));
    } catch {
      // ignore
      /* ignore storage errors */
    }

    // Optional remote endpoint call
    if (weddingData.rsvpEndpoint) {
      fetch(weddingData.rsvpEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(() => {
          setIsLoading(false);
          setIsSubmitted(true);
        })
        .catch(() => {
          setIsLoading(false);
          setIsSubmitted(true);
        });
    } else {
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
      }, 500);
    }
  };

  return (
    <section
      id="rsvp"
      className="max-w-3xl mx-auto px-4 py-12 sm:py-20 text-center"
      aria-labelledby="rsvp-heading"
    >
      <p className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium">
        Kindly Respond
      </p>
      <h2
        id="rsvp-heading"
        className="font-display text-3xl sm:text-5xl text-maroon-deep font-semibold mt-1 mb-2"
      >
        Will You Be Joining Us?
      </h2>
      <p className="font-body text-sm sm:text-base text-text-muted max-w-md mx-auto mb-10">
        We would love to know if you'll be celebrating with us.
      </p>

      <div className="bg-surface border border-border shadow-2 rounded-2xl p-6 sm:p-10 paper-texture text-left max-w-xl mx-auto">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Attendance Toggle */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setAttending(true)}
                className={`flex-1 py-3 px-4 rounded-xl border text-xs sm:text-sm font-body font-medium transition-all focus-visible:outline-2 focus-visible:outline-antique-gold ${
                  attending
                    ? "bg-maroon text-bg border-antique-gold shadow-1"
                    : "bg-surface text-text-muted border-border hover:bg-champagne/30"
                }`}
              >
                With joy, we will be there
              </button>
              <button
                type="button"
                onClick={() => setAttending(false)}
                className={`flex-1 py-3 px-4 rounded-xl border text-xs sm:text-sm font-body font-medium transition-all focus-visible:outline-2 focus-visible:outline-antique-gold ${
                  !attending
                    ? "bg-maroon text-bg border-antique-gold shadow-1"
                    : "bg-surface text-text-muted border-border hover:bg-champagne/30"
                }`}
              >
                With regret, we cannot
              </button>
            </div>

            {/* Celebration Chips (if attending) */}
            {attending && (
              <div className="animate-fadeIn">
                <label className="block font-body text-xs uppercase tracking-wider text-text-muted mb-2 font-medium">
                  Which celebration(s) will you join?
                </label>
                <div className="flex flex-wrap gap-2">
                  {functionsList.map((fn) => {
                    const isSelected = selectedFunctions.includes(fn);
                    return (
                      <button
                        key={fn}
                        type="button"
                        onClick={() => toggleFunction(fn)}
                        aria-pressed={isSelected}
                        className={`px-3 py-1.5 rounded-full text-xs font-body transition-colors focus-visible:outline-2 focus-visible:outline-antique-gold ${
                          isSelected
                            ? "bg-champagne border border-antique-gold text-maroon-deep font-semibold"
                            : "bg-surface border border-border text-text-muted hover:bg-champagne/20"
                        }`}
                      >
                        {isSelected ? `✓ ${fn}` : fn}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Name Input */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="block font-body text-xs uppercase tracking-wider text-text-muted mb-1 font-medium"
              >
                Your Name <span className="text-maroon">*</span>
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                aria-required="true"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-bg text-text text-sm focus:border-antique-gold focus:outline-none"
              />
            </div>

            {/* Guests Stepper */}
            <div>
              <label className="block font-body text-xs uppercase tracking-wider text-text-muted mb-1 font-medium">
                Number of Guests <span className="text-maroon">*</span>
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-9 h-9 rounded-full border border-border bg-surface text-maroon font-bold flex items-center justify-center hover:bg-champagne/30"
                  className="w-9 h-9 rounded-full border border-border bg-surface text-maroon font-bold flex items-center justify-center hover:bg-champagne/30 focus-visible:outline-2 focus-visible:outline-antique-gold"
                  aria-label="Decrease guests"
                >
                  −
                </button>
                <span className="font-display text-xl font-semibold text-text min-w-[2ch] text-center">
                  {guests}
                </span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  className="w-9 h-9 rounded-full border border-border bg-surface text-maroon font-bold flex items-center justify-center hover:bg-champagne/30"
                  className="w-9 h-9 rounded-full border border-border bg-surface text-maroon font-bold flex items-center justify-center hover:bg-champagne/30 focus-visible:outline-2 focus-visible:outline-antique-gold"
                  aria-label="Increase guests"
                >
                  +
                </button>
              </div>
            </div>

            {/* Mobile Number with Country Code */}
            <div>
              <label
                htmlFor="rsvp-mobile"
                className="block font-body text-xs uppercase tracking-wider text-text-muted mb-1 font-medium"
              >
                Mobile Number (optional) Mobile Number{" "}
                <span className="text-text-muted text-[11px]">(optional)</span>
              </label>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-border bg-bg text-text text-sm focus:border-antique-gold focus:outline-none"
                  aria-label="Country code"
                  aria-label="Country calling code"
                >
                  <option value="+91">+91 (IN)</option>
                  <option value="+1">+1 (US)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+971">+971 (UAE)</option>
                  <option value="+61">+61 (AU)</option>
                  <option value="+65">+65 (SG)</option>
                </select>
                <input
                  id="rsvp-mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Mobile digits"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-bg text-text text-sm focus:border-antique-gold focus:outline-none"
                />
              </div>
            </div>

            {errorMessage && <p className="text-xs text-destructive font-body">{errorMessage}</p>}
            {errorMessage && (
              <p className="text-xs text-destructive font-body" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-full bg-maroon text-bg font-body text-xs sm:text-sm uppercase tracking-wider font-medium shadow-2 hover:bg-maroon-deep transition-all flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-antique-gold"
              className="w-full py-3 rounded-full bg-maroon text-bg font-body text-xs sm:text-sm uppercase tracking-wider font-medium shadow-2 hover:bg-maroon-deep transition-all flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-antique-gold disabled:opacity-50"
            >
              {isLoading ? "Submitting…" : "Send RSVP"}
            </button>
          </form>
        ) : (
          /* Success Screen */
          <div className="flex flex-col items-center text-center py-6 animate-fadeIn">
            <div className="w-12 h-12 rounded-full bg-champagne border border-antique-gold flex items-center justify-center text-maroon mb-3 shadow-1">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-bold text-maroon-deep">
              Thank You for Responding!
            </h3>
            <p className="font-body text-xs sm:text-sm text-text-muted mt-1 max-w-xs">
              We have received your RSVP. We cannot wait to celebrate together!
            </p>
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="mt-6 text-xs uppercase tracking-wider text-maroon font-semibold underline underline-offset-4 hover:text-maroon-deep"
              className="mt-6 text-xs uppercase tracking-wider text-maroon font-semibold underline underline-offset-4 hover:text-maroon-deep focus-visible:outline-2 focus-visible:outline-antique-gold"
            >
              Edit my response
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
