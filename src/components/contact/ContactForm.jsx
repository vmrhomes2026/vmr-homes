import SectionContainer from "../ui/SectionContainer";
import PrimaryButton from "../ui/PrimaryButton";

export default function ContactForm() {
  return (
    <section className="bg-white py-24">
      <SectionContainer>

        <div className="mx-auto max-w-3xl rounded-3xl bg-gray-50 p-10 shadow-xl">

          <h2 className="mb-8 text-center text-3xl font-bold text-secondary">
            Request a Free Consultation
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border p-4 outline-none focus:border-primary"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border p-4 outline-none focus:border-primary"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full rounded-xl border p-4 outline-none focus:border-primary"
            />

            <textarea
              rows="5"
              placeholder="Tell us about your project..."
              className="w-full rounded-xl border p-4 outline-none focus:border-primary"
            />

            <PrimaryButton>
              Send Enquiry
            </PrimaryButton>

          </form>

        </div>

      </SectionContainer>
    </section>
  );
}
