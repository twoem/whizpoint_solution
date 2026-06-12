import { CONFIG } from '../config/constants';

export default function LegalPolicyPage() {
  return (
    <div className="section">
      <div className="container-app">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-8">
            Legal Policy
          </h1>

          <div className="card p-8 md:p-10 space-y-8">
            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                1. Company Registration & Compliance
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  {CONFIG.BUSINESS_NAME} is a fully registered and legal Kenyan digital
                  and cyber services company operating in compliance with all applicable
                  laws and regulations of the Republic of Kenya.
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  Our business is registered with the Business Registration Service (BRS)
                  and maintains full compliance with:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>Kenya Revenue Authority (KRA) tax obligations</li>
                  <li>County Government single business permit requirements</li>
                  <li>Data Protection Act, 2019 for handling personal data</li>
                  <li>Consumer Protection regulations</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                2. Service Scope & Limitations
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  {CONFIG.BUSINESS_NAME} operates exclusively in the digital services
                  domain. Our service offerings are limited to:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>Online digital document processing and submissions</li>
                  <li>E-government portal services on behalf of clients</li>
                  <li>Digital document preparation and formatting</li>
                  <li>Software development and web services</li>
                  <li>Online payment facilitation through licensed payment gateways</li>
                </ul>
                <p className="text-slate-600 leading-relaxed mt-4">
                  We expressly do NOT offer: physical photocopying services, printing
                  services, hardware-related services, or any services requiring physical
                  presence at government offices.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                3. Terms of Service
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  By using our services, you agree to the following terms:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    You are the lawful owner or authorized user of all documents and
                    credentials provided.
                  </li>
                  <li>
                    All information provided is accurate and truthful to the best of your
                    knowledge.
                  </li>
                  <li>
                    You will not use our services for any illegal or fraudulent purposes.
                  </li>
                  <li>
                    Payment for services is required before processing begins unless
                    otherwise agreed.
                  </li>
                  <li>
                    Processing times are estimates and may vary based on government system
                    availability.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                4. Refund Policy
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  Refunds are handled on a case-by-case basis. The following conditions
                  apply:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    Full refunds are available if services have not yet been started.
                  </li>
                  <li>
                    Partial refunds may be considered if services are partially completed.
                  </li>
                  <li>
                    No refunds are provided for completed services or government fees
                    already paid.
                  </li>
                  <li>
                    Refund requests must be submitted within 7 days of service delivery.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                5. Intellectual Property
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  All content on this website, including but not limited to text,
                  graphics, logos, and software, is the property of {CONFIG.BUSINESS_NAME}{' '}
                  and is protected by Kenyan and international copyright laws.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                6. Dispute Resolution
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  In the event of any disputes arising from our services, we commit to:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>Responding to complaints within 48 hours</li>
                  <li>Attempting resolution through mutual consultation</li>
                  <li>
                    For unresolved matters, following Kenyan legal jurisdiction and
                    arbitration procedures
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                7. Contact Information
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  For any legal inquiries, please contact us at:
                </p>
                <div className="mt-4 space-y-2 text-slate-600">
                  <p>
                    <strong>Phone:</strong> {CONFIG.BUSINESS_PHONE}
                  </p>
                  <p>
                    <strong>Email:</strong> {CONFIG.BUSINESS_EMAIL}
                  </p>
                  <p>
                    <strong>Location:</strong> {CONFIG.BUSINESS_LOCATION}
                  </p>
                </div>
              </div>
            </section>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                Last updated: January 2024. This policy is subject to periodic updates.
                Continued use of our services constitutes acceptance of any changes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
