package com.ipbus.api.payment.vnpay;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class VNPAYInvoiceData {
    private Long amout;
    private String tnxRef;
    private String createDate;

    private String url;
}
