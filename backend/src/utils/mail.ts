import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  auth: {
    user: process.env.EMAIL_USER || 'dummy@ethereal.email',
    pass: process.env.EMAIL_PASS || 'password',
  },
});

export const sendNoticeEmail = async (to: string, subject: string, html: string) => {
  try {
    const info = await transporter.sendMail({
      from: '"Aerosense PCB Admin" <admin@aerosense.gov>',
      to,
      subject,
      html,
    });
    console.log('Message sent: %s', info.messageId);
    return info.messageId;
  } catch (error) {
    console.error('Email sending failed', error);
  }
};
