import React from 'react';

const PrivacyPolicyContent: React.FC = () => {
  return (
    <div className="text-sm text-gray-700 space-y-4">
      <h3 className="text-xl font-semibold text-gray-800">1. Information We Collect</h3>
      <p>
        We collect personal information such as your name, email address, phone number, and payment details when you book a trip or subscribe to our newsletter. We also collect non-personal data like browser type and IP address for analytics.
      </p>

      <h3 className="text-xl font-semibold text-gray-800">2. How We Use Your Information</h3>
      <p>
        Your information is used to process your bookings, communicate with you about your travel plans, send you marketing materials (if you consent), and improve our services.
      </p>

      <h3 className="text-xl font-semibold text-gray-800">3. Data Security</h3>
      <p>
        We implement a variety of security measures to maintain the safety of your personal information. All transactions are processed through a secure gateway and are not stored or processed on our servers.
      </p>

      <h3 className="text-xl font-semibold text-gray-800">4. Sharing Your Information</h3>
      <p>
        We do not sell, trade, or otherwise transfer your personal information to outside parties without your consent, except to trusted third parties who assist us in operating our website and conducting our business.
      </p>
    </div>
  );
};

export default PrivacyPolicyContent;