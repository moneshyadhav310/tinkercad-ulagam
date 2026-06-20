// TinkerCad Ulagam — Certificates JS
function generateCertificate({ studentName, courseName, completionDate, certificateId }) {
  const canvas  = document.getElementById('cert-canvas');
  const ctx     = canvas.getContext('2d');
  canvas.width  = 1200;
  canvas.height = 850;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1200, 850);
  grad.addColorStop(0, '#0d47a1');
  grad.addColorStop(1, '#1976d2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 850);

  ctx.fillStyle = '#fff';
  ctx.font = 'bold 56px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('Certificate of Completion', 600, 160);

  ctx.font = '28px Segoe UI';
  ctx.fillText('This is to certify that', 600, 260);

  ctx.font = 'bold 48px Georgia';
  ctx.fillStyle = '#ffd700';
  ctx.fillText(studentName, 600, 340);

  ctx.font = '28px Segoe UI';
  ctx.fillStyle = '#fff';
  ctx.fillText('has successfully completed', 600, 420);

  ctx.font = 'bold 36px Segoe UI';
  ctx.fillText(courseName, 600, 490);

  ctx.font = '20px Segoe UI';
  ctx.fillText(`Date: ${completionDate}   |   Certificate ID: ${certificateId}`, 600, 600);

  return canvas.toDataURL('image/png');
}

document.getElementById('generate-btn')?.addEventListener('click', () => {
  const img = generateCertificate({
    studentName:    document.getElementById('student-name').value,
    courseName:     document.getElementById('course-name').value,
    completionDate: new Date().toLocaleDateString('en-IN'),
    certificateId:  'TCU-' + Date.now(),
  });
  const link  = document.createElement('a');
  link.href   = img;
  link.download = 'certificate.png';
  link.click();
});
