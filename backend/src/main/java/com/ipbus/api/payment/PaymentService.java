package com.ipbus.api.payment;

import java.net.UnknownHostException;
import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springframework.stereotype.Service;

import com.ipbus.api.AppConfig;
import com.ipbus.api.email.EmailService;
import com.ipbus.api.invoice.Invoice;
import com.ipbus.api.invoice.InvoiceService;
import com.ipbus.api.invoice.InvoiceState;
import com.ipbus.api.location.snapshot.LocationSnapshot;
import com.ipbus.api.payment.vnpay.VNPAYInvoiceData;
import com.ipbus.api.payment.vnpay.VNPAYService;
import com.ipbus.api.qrcode.QRCodeGenerator;
import com.ipbus.api.ticket.Ticket;
import com.ipbus.api.ticket.TicketService;
import com.ipbus.api.ticket.TicketState;
import com.ipbus.api.user.UserEntity;

import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class PaymentService {

    private final TicketService ticketService;
    private final InvoiceService invoiceService;
    private final VNPAYService vnPayService;
    private final EmailService emailService;

    public String booking(UserEntity user, Integer tripId, String name, String email, String phoneNumber,
            LocationSnapshot startLocation,
            LocationSnapshot endLocation, List<Integer> seatIds, HttpServletRequest request) {

        if (seatIds.size() == 0) {
            throw new IllegalArgumentException("Chưa chọn chỗ ngồi!");
        }

        Ticket ticket = ticketService.prepareTicket(tripId, name, email, phoneNumber, startLocation, endLocation,
                seatIds);
        ticket.setOwner(user);

        Double amout = ticket.getPrice();

        String baseUrl = AppConfig.FRONT_END_URL + "/booking/confirm";
        VNPAYInvoiceData invoiceData = vnPayService.createOrder(request, amout, baseUrl);

        Invoice invoice = invoiceService.createInvoice(invoiceData.getTnxRef(), amout, invoiceData.getCreateDate());
        ticket.setInvoice(invoice);

        ticketService.save(ticket);

        return invoiceData.getUrl();
    }

    public Ticket refund(UserEntity user, Integer ticketId) {
        Ticket ticket = ticketService.getByIdAndOwner(ticketId, user.getId());
        Invoice invoice = ticket.getInvoice();
        if (ticket.getState() != TicketState.PAID || invoice.getState() != InvoiceState.PAID) {
            throw new IllegalArgumentException("Vé hoàn không hợp lệ!");
        }

        // Integer status = 0;
        try {
            // status =
            vnPayService.createRefundOrder(invoice.getAmout(), invoice.getToken(), invoice.getCreateDay(),
                    invoice.getTransactionNo());
        } catch (UnknownHostException e) {
            throw new IllegalArgumentException("Có lỗi xảy ra khi hoàn tiền!");
        }

        // VNPAY hạn chế refund trong môi trường sandbox
        // if (status == 0) {
        // return "Hoàn tiền thất bại!";
        // }

        invoiceService.setRefund(invoice.getId());

        return ticketService.setStateByInvoiceId(invoice.getId(), TicketState.CANCEL);
    }

    public Integer vnPayPaymentCompleted(HttpServletRequest request) {
        Integer paymentStatus = vnPayService.orderReturn(request);
        if (paymentStatus == 1) {
            String token = request.getParameter("vnp_TxnRef");
            Invoice payedInvoice = invoiceService.setPaided(token, request.getParameter("vnp_TransactionNo"));
            ticketService.setStateByInvoiceId(payedInvoice.getId(), TicketState.PAID);
            sendTicketEmail(token);
        } else {
            String token = request.getParameter("vnp_TxnRef");
            Invoice failedInvoice = invoiceService.setFailed(token);
            ticketService.setStateByInvoiceId(failedInvoice.getId(), TicketState.CANCEL);
        }
        return paymentStatus;
    }

    private void sendTicketEmail(String token) {
        Ticket ticket = ticketService.getByToken(token);
        try {
            byte[] qrImage = QRCodeGenerator.generateQRCodeImage(token, 250, 250);
            String htmlBody = emailService.createTicketHtmlBody(ticket.getName(),
                    ticket.getTrip().getStartLocationJson().getName(),
                    ticket.getTrip().getEndLocationJson().getName(),
                    ticket.getTrip().getDate().format(DateTimeFormatter.ofPattern("dd/MM/YYYY")),
                    ticket.getTrip().getTime().format(DateTimeFormatter.ofPattern("HH:mm")),
                    ticket.getTrip().getBus().getPlateNumber(),
                    ticket.getSeats().stream().map(e -> e.getName()).toList(),
                    token);
            emailService.sendEmailWithQRCode(ticket.getEmail(), "Vé xe bạn đã đặt", htmlBody, qrImage);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
