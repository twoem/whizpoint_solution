import { CONFIG } from '../config/constants';

export default function SecurityPolicyPage() {
  return (
    <div className="section">
      <div className="container-app">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-8">
            Security Policy
          </h1>

          <div className="card p-8 md:p-10 space-y-8">
            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                1. Data Security Commitment
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  At {CONFIG.BUSINESS_NAME}, the security of your personal and sensitive
                  information is our highest priority. We implement robust security
                  measures to protect all data entrusted to us during the provision of
                  our digital services.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                2. Data Encryption & Transmission
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  All data transmitted between your device and our servers is protected
                  using industry-standard encryption protocols:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    <strong>SSL/TLS Encryption:</strong> All web communications are
                    encrypted using TLS 1.3 with strong cipher suites.
                  </li>
                  <li>
                    <strong>End-to-End Encryption:</strong> Sensitive documents and
                    credentials are encrypted both in transit and at rest.
                  </li>
                  <li>
                    <strong>Secure Storage:</strong> All stored data uses AES-256
                    encryption for maximum protection.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                3. Data Handling Protocols
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  We adhere to strict protocols when handling your personal information:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    <strong>Access Control:</strong> Only authorized personnel with
                    verified need-to-access can view client data.
                  </li>
                  <li>
                    <strong>Data Minimization:</strong> We collect only information
                    required for service delivery.
                  </li>
                  <li>
                    <strong>Secure Deletion:</strong> All data is purged according to our
                    retention policy.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                4. Document Retention & Deletion
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  To protect your privacy and comply with data protection regulations:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    <strong>24-Hour TTL:</strong> Completed order documents are
                    automatically deleted within 24 hours of delivery.
                  </li>
                  <li>
                    <strong>Secure Purge:</strong> Files are permanently removed from all
                    storage systems with no recovery possibility.
                  </li>
                  <li>
                    <strong>Audit Trail:</strong> All deletion operations are logged for
                    compliance verification.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                5. Credential Protection
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  When you provide login credentials for government portals:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    Credentials are used only for the specific service requested.
                  </li>
                  <li>
                    We never store passwords in plaintext – all credentials are
                    immediately encrypted.
                  </li>
                  <li>
                    System access is logged and monitored for any unauthorized attempts.
                  </li>
                  <li>
                    We recommend changing your passwords after our service is completed.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                6. Payment Security
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  All payments are processed securely through licensed payment providers:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    We use M-Pesa Daraja API for secure mobile money transactions.
                  </li>
                  <li>
                    Payment card data is never stored on our servers.
                  </li>
                  <li>
                    All payment transactions are encrypted end-to-end.
                  </li>
                  <li>
                    Transaction receipts are provided via WhatsApp for your records.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                7. Verification & OTP Security
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  To ensure only you can access your order information:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    WhatsApp OTP verification is required before accessing order details.
                  </li>
                  <li>
                    OTP codes expire within 5 minutes of generation.
                  </li>
                  <li>
                    Multiple failed attempts temporarily lock the session for security.
                  </li>
                  <li>
                    All verification attempts are logged for security monitoring.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                8. Security Infrastructure
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  Our technical infrastructure includes multiple security layers:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>Cloud-hosted with enterprise-grade security certifications</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>Automated threat detection and intrusion prevention</li>
                  <li>Daily backups with encrypted off-site storage</li>
                  <li>DDoS protection and Web Application Firewall (WAF)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                9. Your Responsibilities
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  To help us maintain security, please:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    Keep your phone secure and do not share OTP codes with others.
                  </li>
                  <li>
                    Verify our phone number when communicating via WhatsApp.
                  </li>
                  <li>
                    Report any suspicious activity immediately.
                  </li>
                  <li>
                    Use strong passwords for your accounts.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-4">
                10. Data Breach Response
              </h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed">
                  In the unlikely event of a data breach:
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  <li>
                    We will notify affected users within 72 hours as per Data Protection
                    Act requirements.
                  </li>
                  <li>
                    Detailed information about the breach and remediation steps will be
                    provided.
                  </li>
                  <li>
                    We will cooperate fully with the Office of the Data Protection
                    Commissioner.
                  </li>
                </ul>
              </div>
            </section>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                For security concerns or to report vulnerabilities, please contact{' '}
                {CONFIG.BUSINESS_EMAIL}. Last updated: January 2024.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
