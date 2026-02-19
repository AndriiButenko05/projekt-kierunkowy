import { MapPin, Phone, Mail } from "lucide-react";

export default function Location() {
  return (
    <section className="bg-[var(--background)] w-full py-18" id="location">
      <div className="container w-[410px] md:w-[1440px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6 text-gray-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Location</h2>

          <div className="flex items-center space-x-3">
            <MapPin className="w-6 h-6 text-red-500" />
            <p>Plac Grunwaldzki 22, 50-363 Wroclaw, Poland</p>
          </div>

          <div className="flex items-center space-x-3">
            <Phone className="w-6 h-6 text-red-500" />
            <a href="+48207946128" className="hover:text-red-600">
              +48 207 946 128
            </a>
          </div>

          <div className="flex items-center space-x-3">
            <Mail className="w-6 h-6 text-red-500" />
            <a
              href="mailto:info@cozycorner.co.pl"
              className="hover:text-red-600"
            >
              info@cozycorner.co.pl
            </a>
          </div>

          <p className="text-gray-700 pt-4">
            Visit our cozy showroom or reach out to us for any questions — we’re
            happy to help you make your home feel even more welcoming.
          </p>
        </div>
        <div className="w-full h-[350px] rounded-lg overflow-hidden shadow-md">
          <iframe
            title="Cozy Corner Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10019.198354598648!2d17.052435395014935!3d51.112157712497456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470fe82b590f994b%3A0x25b58f5939f1c6d5!2z0J_QsNGB0LDQtiDQk9GA0YPQvdCy0LDQu9GM0LTRgdC60LjQuQ!5e0!3m2!1sru!2spl!4v1771329674670!5m2!1sru!2spl"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
