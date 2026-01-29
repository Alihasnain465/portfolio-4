"use client";
export default function ContactPage() {
  return (
    <section className="py-25 bg-gray-50">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Get In Touch
        </h2>

        <div className="space-y-4 flex flex-col items-center">
          {/* WhatsApp */}
          <a
            href="https://wa.me/923193504224"
            target="_blank"
            rel="noopener noreferrer"
            className="w-3/5 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors text-center"
          >
            WhatsApp
          </a>

          {/* Email */}
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to
  =hafizalihasnain465@gmail.com"
  target="-blank"
  rel="noopener noreferrer"
  className="w-3/5 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors text-center"
  >
 Email 
</a>
          {/* Address */}
          <a
            href="https://maps.google.com/?q=Faisalabad"
            target="_blank"
            rel="noopener noreferrer"
            className="w-3/5 bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors text-center"
          >
           Address: PAIB Bhowana
          </a>
        </div>
      </div>
    </section>
  );
}