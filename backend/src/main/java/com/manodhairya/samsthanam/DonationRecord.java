package com.manodhairya.samsthanam;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "donations")
public class DonationRecord extends BaseEntity {
  @Column(nullable = false)
  String email;

  String donorName;

  String phone;

  @Column(nullable = false, precision = 14, scale = 2)
  BigDecimal amount;

  @Column(nullable = false)
  String type;

  String campaignSlug;

  @Column(nullable = false)
  boolean anonymous;

  @Column(nullable = false)
  String status = "PENDING";

  @Column(nullable = false)
  String orderId;

  @Column(nullable = false)
  String checkoutUrl;

  protected DonationRecord() {}

  public DonationRecord(String email, String donorName, String phone, BigDecimal amount, String type, String campaignSlug, boolean anonymous, String orderId, String checkoutUrl) {
    this.email = email;
    this.donorName = donorName;
    this.phone = phone;
    this.amount = amount;
    this.type = type;
    this.campaignSlug = campaignSlug;
    this.anonymous = anonymous;
    this.orderId = orderId;
    this.checkoutUrl = checkoutUrl;
  }
}

