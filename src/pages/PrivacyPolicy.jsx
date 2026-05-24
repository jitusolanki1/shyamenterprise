import PageHeader from '../components/PageHeader';

const PrivacyPolicy = () => {
  return (
    <div className="w-full min-h-screen bg-primary-dark">
      <PageHeader title="Privacy Policy" subtitle="Your Data, Protected" />
      
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto glass p-10 md:p-16 rounded-3xl border border-white/5 space-y-8 text-support-gray font-light leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">1. Introduction</h2>
            <p>
              At Shyam Enterprise, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">2. The Data We Collect About You</h2>
            <p className="mb-4">
              We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
              <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
              <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">3. How We Use Your Personal Data</h2>
            <p>
              We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal obligation.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">4. Data Security</h2>
            <p>
              We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
            </p>
          </section>

          <p className="text-sm mt-12 pt-8 border-t border-white/10">
            Last updated: May 2026. For any privacy-specific concerns, please contact us at info@shyamenterprise.com.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
