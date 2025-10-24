package com.ipbus.api.email;

import java.util.List;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class EmailService {

    private JavaMailSender mailSender;

    public void sendEmailWithQRCode(String toEmail, String subject, String htmlBody, byte[] qrCodeImage)
            throws Exception {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(toEmail);
        helper.setSubject(subject);

        // Embed the QR code image in the email body
        helper.setText(htmlBody, true);

        // Add the QR code image as an inline resource
        helper.addInline("qrCodeImage", new ByteArrayResource(qrCodeImage), "image/png");
        mailSender.send(message);
    }

    public String createTicketHtmlBody(String name, String origin, String destination, String date, String time,
            String plateNumber, List<String> seats, String code) {
        return "<!DOCTYPE html>\r\n" + //
                "<html lang=\"en\" xmlns=\"http://www.w3.org/1999/xhtml\">\r\n" + //
                "    <head>\r\n" + //
                "        <meta charset=\"UTF-8\" />\r\n" + //
                "        <title>Your Bus Ticket</title>\r\n" + //
                "        <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\r\n" + //
                "           <style>\r\n" + //
                "            /* Email-safe, inline styles */\r\n" + //
                "            body {\r\n" + //
                "                margin: 0;\r\n" + //
                "                padding: 0;\r\n" + //
                "                background-color: #f4f4f4;\r\n" + //
                "                font-family: Arial, sans-serif;\r\n" + //
                "                color: #262626;\r\n" + //
                "            }\r\n" + //
                "            .container {\r\n" + //
                "                width: 100%;\r\n" + //
                "                max-width: 600px;\r\n" + //
                "                margin: auto;\r\n" + //
                "                background-color: #d9cdbf;\r\n" + //
                "                border-radius: 8px;\r\n" + //
                "                overflow: hidden;\r\n" + //
                "                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\r\n" + //
                "            }\r\n" + //
                "            .header {\r\n" + //
                "                background-color: #262626;\r\n" + //
                "                color: #d9cdbf;\r\n" + //
                "                padding: 20px;\r\n" + //
                "                text-align: center;\r\n" + //
                "            }\r\n" + //
                "            .header h1 {\r\n" + //
                "                margin: 0;\r\n" + //
                "                font-size: 24px;\r\n" + //
                "            }\r\n" + //
                "            .content {\r\n" + //
                "                padding: 20px;\r\n" + //
                "            }\r\n" + //
                "            .ticket-info {\r\n" + //
                "                width: 100%;\r\n" + //
                "                border-collapse: collapse;\r\n" + //
                "                margin-bottom: 20px;\r\n" + //
                "            }\r\n" + //
                "            .ticket-info th,\r\n" + //
                "            .ticket-info td {\r\n" + //
                "                text-align: left;\r\n" + //
                "                padding: 8px 0;\r\n" + //
                "                border-bottom: 1px solid #e0e0e0;\r\n" + //
                "            }\r\n" + //
                "            .ticket-info th {\r\n" + //
                "                width: 30%;\r\n" + //
                "                font-weight: bold;\r\n" + //
                "            }\r\n" + //
                "            .qr-code {\r\n" + //
                "                text-align: center;\r\n" + //
                "                margin-bottom: 20px;\r\n" + //
                "            }\r\n" + //
                "            .footer {\r\n" + //
                "                background-color: #f4f4f4;\r\n" + //
                "                color: #777777;\r\n" + //
                "                text-align: center;\r\n" + //
                "                font-size: 12px;\r\n" + //
                "                padding: 10px;\r\n" + //
                "            }\r\n" + //
                "        </style>" +
                "    </head>\r\n" + //
                "    <body>\r\n" + //
                "        <div class=\"container\">\r\n" + //
                "            <!-- Header -->\r\n" + //
                "            <div class=\"header\">\r\n" + //
                "                <h1>Xác nhận vé xe buýt</h1>\r\n" + //
                "            </div>\r\n" + //
                "\r\n" + //
                "            <!-- Body -->\r\n" + //
                "            <div class=\"content\">\r\n" + //
                "                <p>Kính gửi <strong>" + name + "</strong>,</p>\r\n" + //
                "                <p>\r\n" + //
                "                    Cảm ơn bạn đã đặt vé xe ở <strong>IPBus</strong>. Bên dưới\r\n" + //
                "                    là vé cho chuyến đi sắp tới của bạn:\r\n" + //
                "                </p>\r\n" + //
                "\r\n" + //
                "                <!-- Ticket Details Table -->\r\n" + //
                "                <table class=\"ticket-info\">\r\n" + //
                "                    <tr>\r\n" + //
                "                        <th>Mã vé</th>\r\n" + //
                "                        <td>" + code + "</td>\r\n" + //
                "                    </tr>\r\n" + //
                "                    <tr>\r\n" + //
                "                        <th>Tuyến</th>\r\n" + //
                "                        <td>" + origin + " → " + destination + "</td>\r\n" + //
                "                    </tr>\r\n" + //
                "                    <tr>\r\n" + //
                "                        <th>Ngày</th>\r\n" + //
                "                        <td>" + date + "</td>\r\n" + //
                "                    </tr>\r\n" + //
                "                    <tr>\r\n" + //
                "                        <th>Giờ</th>\r\n" + //
                "                        <td>" + time + "</td>\r\n" + //
                "                    </tr>\r\n" + //
                "                    <tr>\r\n" + //
                "                        <th>Biển số xe</th>\r\n" + //
                "                        <td>" + plateNumber + "</td>\r\n" + //
                "                    </tr>\r\n" + //
                "                    <tr>\r\n" + //
                "                        <th>Chỗ ngồi</th>\r\n" + //
                "                        <td>" + String.join(" | ", seats) + "</td>\r\n" + //
                "                    </tr>\r\n" + //
                "                </table>\r\n" + //
                "\r\n" + //
                "                <!-- QR Code -->\r\n" + //
                "                <div class=\"qr-code\">\r\n" + //
                "                    <p>Xin hãy xuất trình mã QR này khi lên xe:</p>\r\n" + //
                "                    <img\r\n" + //
                "                        src=\"cid:qrCodeImage\"\r\n" + //
                "                        alt=\"Your Ticket QR Code\"\r\n" + //
                "                        width=\"200\"\r\n" + //
                "                        height=\"200\"\r\n" + //
                "                        style=\"border: 1px solid #ddd; border-radius: 4px\"\r\n" + //
                "                    />\r\n" + //
                "                    <p>" + code + "</p>\r\n" + //
                "                </div>\r\n" + //
                "\r\n" + //
                "                <p>Thượng lộ bình an!</p>\r\n" + //
                "                <p>— IPBus</p>\r\n" + //
                "            </div>\r\n" + //
                "\r\n" + //
                "            <!-- Footer -->\r\n" + //
                "            <div class=\"footer\">\r\n" + //
                "                <p>IPBus</p>\r\n" + //
                "                <p>Vui lòng không phản hồi email tự động này.</p>\r\n" + //
                "            </div>\r\n" + //
                "        </div>\r\n" + //
                "    </body>\r\n" + //
                "</html>\r\n" + //
                "";
    }
}
