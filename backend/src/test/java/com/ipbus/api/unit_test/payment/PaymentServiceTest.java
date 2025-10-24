package com.ipbus.api.unit_test.payment;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.ipbus.api.payment.PaymentService;
import com.ipbus.api.ticket.Ticket;
import com.ipbus.api.ticket.TicketService;
import com.ipbus.api.ticket.TicketState;
import com.ipbus.api.invoice.InvoiceService;
import com.ipbus.api.user.UserEntity;

@ExtendWith(MockitoExtension.class)
public class PaymentServiceTest {

    @Mock
    private TicketService ticketService;

    @Mock
    private InvoiceService invoiceService;

    @InjectMocks
    private PaymentService paymentService;

    @Test
    void refund_invalidTicket_throwsException() {
        // Arrange
        UserEntity user = new UserEntity();
        user.setId(1);
        Ticket ticket = new Ticket();
        ticket.setState(TicketState.PLANNED);
        when(ticketService.getByIdAndOwner(anyInt(), eq(user.getId()))).thenReturn(ticket);

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> paymentService.refund(user, 1));
    }
}