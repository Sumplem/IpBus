package com.ipbus.api.invoice;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class InvoiceService {
    private InvoiceRepository invoiceRepository;

    public Invoice createInvoice(String token, Double amout, String createDate) {
        Invoice newInvoice = new Invoice();
        newInvoice.setToken(token);
        newInvoice.setAmout(amout);
        newInvoice.setCreateDay(createDate);
        newInvoice.setState(InvoiceState.PENDING_PAYMENT);
        // return newInvoice;
        return invoiceRepository.save(newInvoice);
    }

    public Invoice save(Invoice invoice) {
        return invoiceRepository.save(invoice);
    }

    public Invoice getInvoiceByToken(String token) {
        return invoiceRepository.findByToken(token)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy hóa đơn!"));
    }

    public Invoice getInvoiceById(Integer id) {
        return invoiceRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy hóa đơn!"));
    }

    public Invoice setPaided(String token, String transactionNo) {
        Invoice invoice = getInvoiceByToken(token);
        invoice.setState(InvoiceState.PAID);
        invoice.setTransactionNo(transactionNo);
        return invoiceRepository.save(invoice);
    }

    public Invoice setExpired(String token) {
        Invoice invoice = getInvoiceByToken(token);
        invoice.setState(InvoiceState.EXPIRED);
        return invoiceRepository.save(invoice);
    }

    public Invoice setFailed(String token) {
        Invoice invoice = getInvoiceByToken(token);
        invoice.setState(InvoiceState.FAILED);
        return invoiceRepository.save(invoice);
    }

    public Invoice setRefund(Integer id) {
        Invoice invoice = getInvoiceById(id);
        invoice.setState(InvoiceState.REFUND);
        return invoiceRepository.save(invoice);
    }
}
