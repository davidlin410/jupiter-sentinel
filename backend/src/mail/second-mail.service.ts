import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class SecondMailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com', // For Gmail, change if using another provider
      port: 465,
      secure: true,
      auth: {
        user: 'administrador@ejsabet.fun',//process.env.EMAIL_USER, // your email
        pass: 'J@iro2919'//process.env.EMAIL_PASS, // app password or smtp password
      },
    });

    /*this.transporter.verify((error, success) => {
      if (error) {
        console.error('❌ SMTP connection failed:', error);
      } else {
        console.log('✅ SMTP server is ready to send emails');
      }
    });*/
  }

  async sendMail(to: string, subject: string, text: string, html?: string) {
    const mailOptions = {
      from: "EjsBetApp",
      to,
      subject,
      text,
      html,
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.log('📧 Email sent:', info.messageId);
      return info;
    } catch (err) {
      console.error('❌ Error sending email:', err);
      throw err;
    }
  }
}
