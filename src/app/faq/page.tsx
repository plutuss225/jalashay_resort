import { Footer } from "@/components/home/footer";

export default function FAQPage() {
  const faqs = [
    {
      question: "Where is Jalashay Resort located?",
      answer: "Jalashay Resort is a serene lake-touch resort located near Panshet, Pune, Maharashtra 412107 (~1 hr from Pune and ~3 hrs from Mumbai), overlooking the Panshet backwaters.",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Jalashay+Resort,+Near+Panshet,+Maharashtra+412107"
    },
    {
      question: "What amenities are provided at the resort?",
      answer: "We offer 23 lake-view cottages, seasonal veg and non-veg buffet dining, a swimming pool, lakeside sunset decks, sunrise treks, indoor and outdoor games, open-air cinema, bonfire nights, and event spaces for weddings and celebrations."
    },
    {
      question: "How can I book a stay and what is the advance payment policy?",
      answer: "You can reserve your stay by clicking the 'Book Now' button on our website or by contacting our reservations desk at +91 73788 18818. A 50% advance payment is required to confirm your reservation, and the remaining balance is payable at check-in."
    },
    {
      question: "What are the check-in and check-out timings?",
      answer: "Standard check-in is at 2:00 PM (early check-in is subject to availability) and check-out is at 11:00 AM."
    },
    {
      question: "Is the resort pet-friendly?",
      answer: "Yes, pets are welcome at Jalashay Resort at ₹500 per pet. Please note that pets are not allowed in the dining area."
    },
    {
      question: "What is the cancellation and refund policy?",
      answer: "We have a strict no-refund policy. However, bookings may be postponed up to 6 months with prior notice."
    }
  ];

  return (
    <main className="min-h-screen bg-background pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-display text-4xl md:text-5xl text-foreground mb-12">Frequently Asked Questions</h1>
        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border/60 pb-6">
              <h3 className="font-display text-2xl text-foreground mb-3">{faq.question}</h3>
              <p className="font-sans text-foreground/80 leading-relaxed">
                {faq.answer}
              </p>
              {"mapLink" in faq && faq.mapLink && (
                <a
                  href={faq.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs uppercase tracking-[0.18em] text-[color:var(--gold)] hover:underline"
                >
                  Open in Google Maps →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-24">
        <Footer />
      </div>
    </main>
  );
}
