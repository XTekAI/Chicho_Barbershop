import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import { editorialPages, editorialPath, fadeGuide, type Locale } from '@/lib/editorial';
import Team from '@/components/Team';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import LoyaltyPopup from '@/components/LoyaltyPopup';

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Chicho Barbershop | Barbershop in Trenton, NJ",
    description: "Haircuts, fades and beard trims at 869 E State St. Book online or walk in.",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "Chicho Barbershop LLC",
    images: [{ url: "/business.jpg", alt: "Chicho Barbershop exterior in Trenton, NJ" }],
  },
};

function serviceLinks(locale: Locale) {
  const cardServices = ['haircuts', 'haircuts', 'beard', 'braids', 'nails'];
  return {
    cards: cardServices.map((id) => editorialPath(editorialPages.find((page) => page.id === id)!, locale)),
    guide: editorialPath(fadeGuide, locale),
  };
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HairSalon",
            "@id": siteUrl + "/#business",
            name: "Chicho Barbershop LLC",
            url: siteUrl + "/",
            telephone: "+1-609-310-8842",
            description:
              "Chicho Barbershop LLC is a professional barbershop located in Trenton, New Jersey offering barber haircuts, braids, custom hair designs, manicure and pedicure services. The shop is owned by Chicho, a barber with more than 15 years of experience in the barbering industry.",
            image: siteUrl + "/business.jpg",
            logo: siteUrl + "/chicho-logo.webp",
            sameAs: [
              "https://www.instagram.com/chichobarbershop",
              "https://www.facebook.com/profile.php?id=100054426762491",
            ],
            founder: {
              "@type": "Person",
              name: "Chicho",
              jobTitle: "Master Barber",
              description:
                "Professional barber with more than 15 years of experience in haircuts, fades, designs, and grooming services.",
            },
            foundingDate: "2010",
            address: {
              "@type": "PostalAddress",
              streetAddress: "869 E State St",
              addressLocality: "Trenton",
              addressRegion: "NJ",
              postalCode: "08609",
              addressCountry: "US",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 40.2235967,
              longitude: -74.7452216,
            },
            hasMap:
              "https://www.google.com/maps/place/Chicho+Barbershop+LLC/@40.2236008,-74.7477965,17z/data=!3m1!4b1!4m6!3m5!1s0x89c15905d680000f:0xf9cfbe8453285485!8m2!3d40.2235967!4d-74.7452216!16s%2Fg%2F11yfqkx5c3",
            priceRange: "$$",
            areaServed: [
              { "@type": "City", name: "Trenton" },
              { "@type": "City", name: "Hamilton" },
              { "@type": "City", name: "Ewing" },
            ],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
                opens: "09:00",
                closes: "19:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Friday", "Saturday"],
                opens: "08:00",
                closes: "20:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Sunday",
                opens: "09:00",
                closes: "17:00",
              },
            ],
            employee: [
              {
                "@type": "Person",
                name: "María",
                jobTitle: "Braiding Specialist",
                description: "Professional braiding specialist offering box braids, knotless braids, cornrows, twists, and all types of protective styles at Chicho Barbershop LLC in Trenton, NJ.",
                knowsAbout: ["Braids", "Box Braids", "Knotless Braids", "Cornrows", "Twists", "Trenzas", "Protective Styles", "Natural Hair"],
                url: siteUrl + "/team/maria",
              },
              {
                "@type": "Person",
                name: "Gaby",
                jobTitle: "Nail Technician",
                description: "Certified nail technician offering manicure, pedicure, gel nails, acrylic nails, and nail art at Chicho Barbershop LLC in Trenton, NJ.",
                knowsAbout: ["Manicure", "Pedicure", "Gel Nails", "Acrylic Nails", "Nail Art", "Nail Design", "Uñas", "Spa Pedicure"],
                url: siteUrl + "/team/gabi",
              },
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Barbershop and Beauty Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Regular Haircut",
                    description: "Precision haircut tailored to your face shape and style preferences.",
                    provider: { "@type": "LocalBusiness", name: "Chicho Barbershop LLC" },
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Fades",
                    description: "Clean skin fade or taper — low, mid or high, perfectly blended.",
                    provider: { "@type": "LocalBusiness", name: "Chicho Barbershop LLC" },
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Haircut + Beard",
                    description: "Full haircut combined with expert beard sculpting and lining.",
                    provider: { "@type": "LocalBusiness", name: "Chicho Barbershop LLC" },
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Braids",
                    description: "Professional braiding styles including box braids, knotless braids, cornrows and twists by specialist María at Chicho Barbershop in Trenton NJ.",
                    provider: { "@type": "Person", name: "María" },
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Manicure",
                    description: "Professional manicure and nail art services by nail technician Gaby at Chicho Barbershop in Trenton NJ.",
                    provider: { "@type": "Person", name: "Gaby" },
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Pedicure",
                    description: "Professional pedicure and nail care services by nail technician Gaby at Chicho Barbershop in Trenton NJ.",
                    provider: { "@type": "Person", name: "Gaby" },
                  },
                },
              ],
            },
          }),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Services links={{ en: serviceLinks('en'), es: serviceLinks('es') }} />
        <Team />
        <Gallery />
        <About />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
      <BackToTop />
      <LoyaltyPopup />
    </>
  );
}
