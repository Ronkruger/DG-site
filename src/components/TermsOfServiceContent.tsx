import React from 'react';

const TermsOfServiceContent: React.FC = () => {
  return (
    <div className="text-sm text-gray-700 space-y-4">
      <h3 className="text-xl font-semibold text-gray-800">1. Acceptance of Terms</h3>
      <p>
        By accessing or using our service, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you may not use our service.
      </p>

      <h3 className="text-xl font-semibold text-gray-800">2. Use of Service</h3>
      <p>
        You agree to use our service only for lawful purposes. You are prohibited from using the service in a way that could damage, disable, or impair our servers or networks.
      </p>

      <h3 className="text-xl font-semibold text-gray-800">3. Booking and Payments</h3>
      <p>
        All bookings are subject to availability and confirmation. Prices are subject to change without notice. By submitting a booking, you authorize us to charge your credit card or other payment method for the total amount.
      </p>

      <h3 className="text-xl font-semibold text-gray-800">4. Limitation of Liability</h3>
      <p>
        SNAELAND shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our service.
      </p>
    </div>
  );
};

export default TermsOfServiceContent;