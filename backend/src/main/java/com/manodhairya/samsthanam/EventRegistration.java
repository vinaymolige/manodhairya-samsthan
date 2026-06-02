package com.manodhairya.samsthanam;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "event_registrations")
public class EventRegistration extends BaseEntity {
  @Column(nullable = false)
  String name;

  @Column(nullable = false)
  String email;

  @Column(nullable = false)
  String phone;

  @Column(nullable = false)
  String eventSlug;

  @Column(nullable = false)
  String role;

  @Column(nullable = false)
  String status = "CONFIRMED";

  protected EventRegistration() {}

  public EventRegistration(String name, String email, String phone, String eventSlug, String role) {
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.eventSlug = eventSlug;
    this.role = role;
  }
}

