package com.manodhairya.samsthanam;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

record ContactRequest(
    @NotBlank String name,
    @Email String email,
    String phone,
    @NotBlank String subject,
    @NotBlank String message) {}

record VolunteerRequest(String name, Integer age, String phone, String email, String skills, String availability, String city, String interests, String emergencyContact, String category) {}

record DonationRequest(String donorName, String email, String phone, Double amount, String type, String campaignSlug, Boolean anonymous) {}

record EventRegistrationRequest(String name, String email, String phone, String eventSlug, String role) {}

record AdminNotificationRequest(String title, String message, String audience) {}

record ApiMessageResponse(String message) {}

record VolunteerResponse(String message, String whatsappInvite, Long id) {}

record DonationResponse(String message, String orderId, String checkoutUrl, String status, Double amount, String currency) {}



