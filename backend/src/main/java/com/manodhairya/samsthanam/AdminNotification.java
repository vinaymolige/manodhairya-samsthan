package com.manodhairya.samsthanam;
//comments added
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "notifications")
public class AdminNotification extends BaseEntity {
  @Column(nullable = false)
  String title;

  @Column(nullable = false, columnDefinition = "text")
  String message;

  String audience;

  protected AdminNotification() {}

  public AdminNotification(String title, String message, String audience) {
    this.title = title;
    this.message = message;
    this.audience = audience;
  }
}

