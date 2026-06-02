package com.manodhairya.samsthanam;

import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ApiController {
  private final ContactMessageRepository contactMessages;
  private final VolunteerApplicationRepository volunteers;
  private final DonationRecordRepository donations;
  private final EventRegistrationRepository eventRegistrations;
  private final AdminNotificationRepository notifications;
  private final AppProperties properties;

  public ApiController(ContactMessageRepository contactMessages,
                       VolunteerApplicationRepository volunteers,
                       DonationRecordRepository donations,
                       EventRegistrationRepository eventRegistrations,
                       AdminNotificationRepository notifications,
                       AppProperties properties) {
    this.contactMessages = contactMessages;
    this.volunteers = volunteers;
    this.donations = donations;
    this.eventRegistrations = eventRegistrations;
    this.notifications = notifications;
    this.properties = properties;
  }

  @GetMapping("/health")
  public ApiMessageResponse health() {
    return new ApiMessageResponse("ok");
  }

  @PostMapping("/contact")
  public ApiMessageResponse contact(@Valid @RequestBody ContactRequest request) {
    contactMessages.save(new ContactMessage(request.name(), request.email(), request.phone(), request.subject(), request.message()));
    return new ApiMessageResponse("contact_saved");
  }

  @PostMapping("/volunteers")
  public VolunteerResponse volunteers(@Valid @RequestBody VolunteerRequest request) {
    var volunteer = volunteers.save(new VolunteerApplication(request.name(), request.age(), request.phone(), request.email(), request.skills(), request.availability(), request.city(), request.interests(), request.emergencyContact(), request.category()));
    volunteer.whatsappInvite = inviteUrl();
    volunteers.save(volunteer);
    return new VolunteerResponse("volunteer_saved", volunteer.whatsappInvite, volunteer.id);
  }

  @PostMapping("/donations")
  public DonationResponse donations(@Valid @RequestBody DonationRequest request) {
    String orderId = "order_" + UUID.randomUUID().toString().replace("-", "");
    String checkoutUrl = "/checkout/" + orderId;
    var donation = new DonationRecord(request.email(), request.donorName(), request.phone(), request.amount(), request.type(), request.campaignSlug(), Boolean.TRUE.equals(request.anonymous()), orderId, checkoutUrl);
    donations.save(donation);
    return new DonationResponse("donation_initialized", orderId, checkoutUrl, donation.status, request.amount(), properties.razorpay() != null && properties.razorpay().currency() != null ? properties.razorpay().currency() : "INR");
  }

  @PostMapping("/events/register")
  public ApiMessageResponse register(@Valid @RequestBody EventRegistrationRequest request) {
    eventRegistrations.save(new EventRegistration(request.name(), request.email(), request.phone(), request.eventSlug(), request.role()));
    return new ApiMessageResponse("event_registered");
  }

  @PostMapping("/admin/notify")
  public ApiMessageResponse notify(@Valid @RequestBody AdminNotificationRequest request) {
    notifications.save(new AdminNotification(request.title(), request.message(), request.audience()));
    return new ApiMessageResponse("notification_saved");
  }

  @ExceptionHandler
  @ResponseStatus(HttpStatus.BAD_REQUEST)
  public ApiMessageResponse handleValidation(Exception ex) {
    return new ApiMessageResponse(ex.getMessage());
  }

  private String inviteUrl() {
    return properties.whitelist() != null && properties.whitelist().whatsappInviteUrl() != null ? properties.whitelist().whatsappInviteUrl() : "";
  }
}


