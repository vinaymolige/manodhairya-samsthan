package com.manodhairya.samsthanam;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "event_registrations")
public class EventRegistration extends BaseEntity {
    @Column(nullable = false)
    public String eventSlug;

    @Column(nullable = false)
    public String name;

    @Column(nullable = false)
    public String email;

    public String phone;

    public String role = "attendee";

    public EventRegistration() {}

    public EventRegistration(String name, String email, String phone, String eventSlug, String role) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.eventSlug = eventSlug;
        this.role = role;
    }
}

