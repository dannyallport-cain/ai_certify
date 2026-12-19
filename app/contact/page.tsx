import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { ContactForm } from '@/components/contact/ContactForm';

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Contact Us</h1>
              <p className="text-xl text-slate-600 dark:text-slate-400">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Info Section */}
              <div className="space-y-8 flex flex-col justify-center">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">We're Here to Help</h2>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    We appreciate your interest in FastCert. Please use the contact form to send us your message, and we'll get back to you as soon as possible.
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    All inquiries submitted through the form below are our preferred method of communication.
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">Send us a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
