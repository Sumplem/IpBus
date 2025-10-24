package com.ipbus.api.payment;

import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipbus.api.payment.dto.BookingDto;
import com.ipbus.api.payment.dto.VNPAYResponseIPN;
import com.ipbus.api.payment.vnpay.VNPAYService;
import com.ipbus.api.ticket.Ticket;
import com.ipbus.api.ticket.dto.TicketDto;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/payment")
@AllArgsConstructor
public class PaymentController {

    private final UserEntityService userEntityService;
    private final PaymentService paymentService;
    private final VNPAYService vnpayService;
    private final ModelMapper modelMapper;

    @PostMapping("/booking")
    public ResponseEntity<String> booking(@Valid @RequestBody BookingDto bookingDto,
            @AuthenticationPrincipal UserDetails userDetails, HttpServletRequest request) {
        UserEntity user = null;

        if (userDetails != null) {
            user = userEntityService.getUserByUsername(userDetails.getUsername());
        }

        String url = paymentService.booking(user, bookingDto.getTripId(), bookingDto.getName(), bookingDto.getEmail(),
                bookingDto.getPhoneNumber(), bookingDto.getStartLocation(), bookingDto.getEndLocation(),
                bookingDto.getSeatIds(), request);
        return ResponseEntity.ok(url);
    }

    @GetMapping("/confirm")
    public ResponseEntity<String> confirmVnpay(HttpServletRequest request) {
        Integer status = vnpayService.orderReturn(request);

        if (status == 1) {
            return ResponseEntity.ok("ok");
        }

        return ResponseEntity.status(HttpStatus.EXPECTATION_FAILED).body("fail");
    }

    @PreAuthorize("isAuthenticated()")
    @GetMapping("/refund/{id}")
    public ResponseEntity<TicketDto> refundTicket(@AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Integer id) {
        UserEntity user = userEntityService.getUserByUsername(userDetails.getUsername());

        Ticket ticket = paymentService.refund(user, id);

        return ResponseEntity.ok(modelMapper.map(ticket, TicketDto.class));
    }

    @GetMapping("/vnpay/IPN")
    public ResponseEntity<VNPAYResponseIPN> vnpayResponse(HttpServletRequest request) {
        Integer paystatus = paymentService.vnPayPaymentCompleted(request);
        if (paystatus == 1) {
            return ResponseEntity.ok(new VNPAYResponseIPN("00", "Giao dich thanh cong"));
        }
        return ResponseEntity.ok(new VNPAYResponseIPN("97", "Co loi khi giao dich!"));
    }

}
