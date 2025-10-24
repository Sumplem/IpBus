package com.ipbus.api.unit_test.invoice;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.ipbus.api.invoice.Invoice;
import com.ipbus.api.invoice.InvoiceRepository;
import com.ipbus.api.invoice.InvoiceService;

@ExtendWith(MockitoExtension.class)
public class InvoiceServiceTest {

    @Mock
    private InvoiceRepository invoiceRepository;

    @InjectMocks
    private InvoiceService invoiceService;

    @Test
    void getInvoiceByToken_invoiceExists_returnsInvoice() {
        // Arrange
        String token = "testToken";
        Invoice invoice = new Invoice();
        invoice.setToken(token);
        when(invoiceRepository.findByToken(token)).thenReturn(Optional.of(invoice));

        // Act
        Invoice result = invoiceService.getInvoiceByToken(token);

        // Assert
        assertEquals(token, result.getToken());
    }

    @Test
    void getInvoiceByToken_invoiceNotFound_throwsException() {
        // Arrange
        when(invoiceRepository.findByToken(anyString())).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> invoiceService.getInvoiceByToken("unknownToken"));
    }
}