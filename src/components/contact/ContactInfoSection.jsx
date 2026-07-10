import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import SectionContainer from "../ui/SectionContainer";
import SectionHeader from "../ui/SectionHeader";
import ContactInfoCard from "./ContactInfoCard";

import company from "../../data/company";

export default function ContactInfoSection() {
  return (
    <section className="bg-gray-50 py-24">
      <SectionContainer>

        <SectionHeader
          eyebrow="Get In Touch"
          title="We're Here To Help"
          description="Contact us today for premium interior design solutions tailored to your home."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          <ContactInfoCard
            icon={FaPhoneAlt}
            title="Phone"
            value={company.phone}
            href={`tel:${company.phone}`}
          />

          <ContactInfoCard
            icon={FaEnvelope}
            title="Email"
            value={company.email}
            href={`mailto:${company.email}`}
          />

          <ContactInfoCard
            icon={FaMapMarkerAlt}
            title="Location"
            value={company.location}
            href="https://maps.google.com"
          />

        </div>

      </SectionContainer>
    </section>
  );
}
