"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const common_1 = require("@nestjs/common");
const nodemailer_1 = require("nodemailer");
const sendEmail = async (data) => {
    try {
        if (!data.to && !data.cc && !data.bcc) {
            throw new common_1.BadRequestException('Missing email destination');
        }
        if (!data.html && !data.text && !data.attachments?.length) {
            throw new common_1.BadRequestException('Missing email content');
        }
        const transporter = (0, nodemailer_1.createTransport)({
            host: 'smtp.gmail.email',
            service: 'gmail',
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASSWORD,
            },
        });
        await transporter.sendMail({
            from: `"TenanTime" <${process.env.EMAIL}>`,
            ...data,
        });
    }
    catch (error) {
        throw new common_1.InternalServerErrorException(error instanceof Error ? error.message : 'Email sending failed');
    }
};
exports.sendEmail = sendEmail;
//# sourceMappingURL=send.email.js.map