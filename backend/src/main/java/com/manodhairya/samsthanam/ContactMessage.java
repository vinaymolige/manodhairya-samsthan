package com.manodhairya.samsthanam;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "contact_messages")
public class ContactMessage extends BaseEntity {
	@Column(nullable = false)
	public String name;

	@Column(nullable = false)
	public String email;

	public String phone;

	@Column(nullable = false)
	public String subject;

	@Column(nullable = false, columnDefinition = "text")
	public String message;

	public ContactMessage() {}

	public ContactMessage(String name, String email, String phone, String subject, String message) {
		this.name = name;
		this.email = email;
		this.phone = phone;
		this.subject = subject;
		this.message = message;
	}
}


