export const adminEmailTemplate = ({ name, email, message }) => `
  <div style="font-family:Arial; padding:20px">
    <h2>📩 New Portfolio Contact</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Message:</strong></p>
    <p>${message}</p>
    <hr />
    <small>Mechanical Engineer Portfolio</small>
  </div>
`;

export const userAutoReplyTemplate = ({ name }) => `
  <div style="font-family:Arial; padding:20px">
    <h2>Thank you for contacting me, ${name} 👋</h2>
    <p>
      I have received your message and will get back to you as soon as possible.
    </p>
    <p>
      Regards,<br/>
      <strong>Unnati Shekate</strong><br/>
      Mechanical Engineer
    </p>
  </div>
`;
