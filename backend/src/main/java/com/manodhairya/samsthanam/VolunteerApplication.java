package com.manodhairya.samsthanam;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "volunteers")
public class VolunteerApplication extends BaseEntity {
	@Column(nullable = false)
	public String name;

	@Column(nullable = false)
	public Integer age;

	@Column(nullable = false)
	public String phone;

	@Column(nullable = false)
	public String email;

	@Column(nullable = false)
	public String skills;

	@Column(nullable = false)
	public String availability;

	@Column(nullable = false)
	public String city;

	@Column(nullable = false)
	public String interests;

	@Column(nullable = false)
	public String emergencyContact;

	@Column(nullable = false)
	public String category;

	public String whatsappInvite;

	public VolunteerApplication() {}

	public VolunteerApplication(String name, Integer age, String phone, String email, String skills, String availability, String city, String interests, String emergencyContact, String category) {
		this.name = name;
		this.age = age;
		this.phone = phone;
		this.email = email;
		this.skills = skills;
		this.availability = availability;
		this.city = city;
		this.interests = interests;
		this.emergencyContact = emergencyContact;
		this.category = category;
	}
}


