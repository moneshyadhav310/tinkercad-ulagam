// TinkerCad Ulagam — Payment JS (Razorpay integration)
function initiatePayment({ amount, name, email, phone, description, orderId }) {
  const options = {
    key:          'YOUR_RAZORPAY_KEY_ID',
    amount:       amount * 100,     // paise
    currency:     'INR',
    name:         'TinkerCad Ulagam',
    description,
    order_id:     orderId,
    prefill:      { name, email, contact: phone },
    theme:        { color: '#0d47a1' },
    handler(response) {
      verifyPayment(response).then(() => { window.location.href = '/student/my-courses.html'; });
    },
  };
  new Razorpay(options).open();
}

async function verifyPayment(paymentData) {
  await fetch('/api/verify-payment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paymentData),
  });
}

document.getElementById('pay-btn')?.addEventListener('click', () => {
  const amount = parseInt(document.getElementById('amount').dataset.amount, 10);
  initiatePayment({
    amount,
    name:        Auth.currentUser()?.displayName || '',
    email:       Auth.currentUser()?.email       || '',
    phone:       '',
    description: document.title,
    orderId:     '',
  });
});
