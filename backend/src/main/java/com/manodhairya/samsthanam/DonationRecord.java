package com.manodhairya.samsthanam;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "donations")
public class DonationRecord extends BaseEntity {
    public String email;
    public String donorName;
    public String phone;

    @Column(nullable = false)
    public BigDecimal amount;

    public String type;
    public String campaignSlug;
    public Boolean anonymousFlag;
    public String razorpayOrderId;
    public String checkoutUrl;
    public String status = "initiated";
    @Column(columnDefinition = "text")
    public String webhookPayload;

    public DonationRecord() {}

    public DonationRecord(String email, String donorName, String phone, Double amount, String type, String campaignSlug, Boolean anonymousFlag, String razorpayOrderId, String checkoutUrl) {
        this.email = email;
        this.donorName = donorName;
        this.phone = phone;
        this.amount = BigDecimal.valueOf(amount == null ? 0.0 : amount);
        this.type = type;
        this.campaignSlug = campaignSlug;
        this.anonymousFlag = anonymousFlag;
        this.razorpayOrderId = razorpayOrderId;
        this.checkoutUrl = checkoutUrl;
    }
}

