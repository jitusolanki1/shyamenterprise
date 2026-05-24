import PageHeader from '../components/PageHeader';

const TermsOfService = () => {
  return (
    <div className="w-full min-h-screen bg-primary-dark">
      <PageHeader title="Terms of Service" subtitle="Agreement & Guidelines" />
      
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto glass p-10 md:p-16 rounded-3xl border border-white/5 space-y-8 text-support-gray font-light leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing or using the Shyam Enterprise website and our services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">2. Use License</h2>
            <p className="mb-4">
              Permission is granted to temporarily download one copy of the materials (information or software) on Shyam Enterprise's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify or copy the materials;</li>
              <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website;</li>
              <li>Remove any copyright or other proprietary notations from the materials; or</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">3. Disclaimer</h2>
            <p>
              The materials on Shyam Enterprise's website are provided on an 'as is' basis. Shyam Enterprise makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-support-white mb-4">4. Limitations</h2>
            <p>
              In no event shall Shyam Enterprise or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Shyam Enterprise's website, even if Shyam Enterprise or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <p className="text-sm mt-12 pt-8 border-t border-white/10">
            Last updated: May 2026. For questions regarding these terms, please contact us at info@shyamenterprise.com.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
