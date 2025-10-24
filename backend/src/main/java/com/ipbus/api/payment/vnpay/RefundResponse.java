package com.ipbus.api.payment.vnpay;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class RefundResponse {
    private String vnp_ResponseCode;
    private String vnp_TxnRef;
    private String vnp_TransactionNo;
    private String vnp_TransactionType;
    private String vnp_TransactionStatus;
    private String vnp_OrderInfo;
    private String vnp_Amount;
    private String vnp_ResponseId;
    private String vnp_SecureHash;
}