import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { createTransport, SendMailOptions, Transporter } from 'nodemailer';

export const sendEmail = async (data: SendMailOptions): Promise<void> => {
  try {
    if (!data.to && !data.cc && !data.bcc) {
      throw new BadRequestException('Missing email destination');
    }

    if (!data.html && !data.text && !data.attachments?.length) {
      throw new BadRequestException('Missing email content');
    }

    // Create a test account or replace with real credentials.
    const transporter: Transporter = createTransport({
      host: 'smtp.gmail.email',
      service: 'gmail',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"TenanTime" <${process.env.EMAIL}>`,
      ...data,
    });
  } catch (error) {
    throw new InternalServerErrorException(
      error instanceof Error ? error.message : 'Email sending failed',
    );
  }
};
