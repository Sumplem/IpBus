package com.ipbus.api.payment.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class VNPAYResponseIPN {
    private String RspCode;
    private String Message;

    public VNPAYResponseIPN(String rspCode, String message) {
        this.RspCode = rspCode;
        this.Message = message;
    }
}
