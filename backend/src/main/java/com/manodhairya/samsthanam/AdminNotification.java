package com.manodhairya.samsthanam;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "admin_notifications")
public class AdminNotification extends BaseEntity {
    @Column(nullable = false)
    public String title;

    @Column(nullable = false, columnDefinition = "text")
    public String message;

    public String audience;

    public AdminNotification() {}

    public AdminNotification(String title, String message, String audience) {
        this.title = title;
        this.message = message;
        this.audience = audience;
    }
}

