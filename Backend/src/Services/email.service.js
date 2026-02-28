import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com", // ✅ Explicit host
  port: 587, // ✅ TLS port
  secure: false,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});
// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Transporter verification failed:", error);
  } else {
    console.log("✅ Server is ready to send emails");
  }
});

export const generateEmailTemplate = ({ message }) => {
  return `
  
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Skillify Academy</title>
</head>
<body style="margin: 0; padding: 0;font-family: Arial, sans-serif; ">
    <table role="presentation" style="width: 100%; border-collapse: collapse;">
        <tr>
            <td align="center" style="padding: 20px 0;">
                <table role="presentation" style="width: 600px; max-width: 100%; border-collapse: collapse; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    
                    <!-- Header with Logo and Title -->
                    <tr>
                        <td style="border-radius:20px 20px 0px 0px; background: #2A7B9B;
background: linear-gradient(56deg, rgba(42, 123, 155, 1) 0%, rgba(95, 156, 217, 0.8) 37%, rgba(159, 224, 186, 0.67) 49%, rgba(245, 241, 122, 1) 61%, rgba(237, 221, 83, 0.77) 100%); padding: 10px 20px; text-align: center;">
                            <!-- Logo -->
                            <div style="margin-bottom: 5px;">
                                <img src="https://res.cloudinary.com/dihw4kmkg/image/upload/v1771057750/Logo_Skillify-01_m8reyy.png" 
                                     alt="Skillify Academy Logo" 
                                     width="250" 
                                     style="max-width: 100%; height: auto; display: inline-block;">
                            </div>
                            
                            <!-- Heading -->
                            <p style="margin: 0; color: black;font-weight:bold;font-family:sins; font-size: 20px; font-weight: bold;">Empowering Future Tech Professionals</p>
                        </td>
                    </tr>
                    
                    <!-- Main Content -->
                    <tr>
                        <td style="padding: 40px 30px; ">
                            <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                                Dear Learner,
                            </p>
                            <p style="margin: 0 0 30px 0; color: #555555; font-size: 16px; line-height: 1.6;">
                                ${message}
                            </p>
                            
                            <!-- CTA Button -->
                            <table role="presentation" style="margin: 0 auto; border-collapse: collapse;">
                                <tr>
                                    <td style="text-align: center;">
                                        <a href="https://www.skillifyacademy.org/courses" style="display: inline-block; padding: 14px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.4);">
                                            Explore Our Courses
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f4f4f4;padding: 30px 20px; border-top: 1px solid #e0e0e0;">
                            <p style="margin: 0 0 15px 0; color: #666666; font-size: 14px; text-align: center;">
                                © ${new Date().getFullYear()} Skillify Academy. All rights reserved.
                            </p>
                            <p style="margin: 0 0 15px 0; text-align: center;">
                                <a href="https://www.skillifyacademy.org/faq" style="color: #667eea; text-decoration: none; margin: 0 10px; font-size: 14px;">FAQ</a>
                                <span style="color: #cccccc;">|</span>
                                <a href="https://www.skillifyacademy.org/contact" style="color: #667eea; text-decoration: none; margin: 0 10px; font-size: 14px;">Contact Support</a>
                            </p>
                            <p style="margin: 0; color: #999999; font-size: 12px; text-align: center; line-height: 1.5;">
                                You are receiving this email because you interacted with Skillify Academy.
                            </p>
                            <p style="margin: 10px 0 0 0; color: #999999; font-size: 12px; text-align: center;">
                                Developer: <strong><a style="margin: 10px 0 0 0; color: #999999; font-size: 14px; text-align: center; text-decoration:none;border-bottom:1px solid;" href="https://www.zainul.site">Hafiz Zain-Ul-Abedin<a/></strong>
                            </p>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>

  `;
};
export const sendEmail = async ({ to, subject, message }) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL,
      to,
      subject,
      html: message,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log("📨 Email sent successfully:", result.response);
    return result;
  } catch (error) {
    console.error("❌ Failed to send email:", error.message);
    console.error("Full error:", error);
    throw new Error(`Failed to send email: ${error.message}`);
  }
};
