package com.manodhairya.samsthanam;

import jakarta.validation.Valid;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.UUID;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class ApiController {
  private static final Logger log = LoggerFactory.getLogger(ApiController.class);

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
    ContactMessage message = contactMessages.save(new ContactMessage(request.name(), request.email(), request.phone(), request.subject(), request.message()));
    log.info("Contact message saved: id={}, email={}, subject={}", message.getId(), request.email(), request.subject());
    return new ApiMessageResponse("contact_saved");
  }

  @PostMapping("/volunteers")
  public VolunteerResponse volunteers(@Valid @RequestBody VolunteerRequest request) {
    var volunteer = volunteers.save(new VolunteerApplication(request.name(), request.age(), request.phone(), request.email(), request.skills(), request.availability(), request.city(), request.interests(), request.emergencyContact(), request.category()));
    volunteer.whatsappInvite = inviteUrl();
    volunteers.save(volunteer);
    log.info("Volunteer application saved: id={}, email={}, category={}", volunteer.getId(), request.email(), request.category());
    return new VolunteerResponse("volunteer_saved", volunteer.whatsappInvite, volunteer.getId());
  }

  @PostMapping("/donations")
  public ResponseEntity<ApiMessageResponse> donations(@Valid @RequestBody DonationRequest request) {
    // Donations are currently disabled
    return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
        .body(new ApiMessageResponse("Donation system is currently disabled. Please contact us directly for support."));
  }

  @PostMapping("/events/register")
  public ApiMessageResponse register(@Valid @RequestBody EventRegistrationRequest request) {
    EventRegistration registration = eventRegistrations.save(new EventRegistration(request.name(), request.email(), request.phone(), request.eventSlug(), request.role()));
    log.info("Event registration saved: id={}, email={}, eventSlug={}, role={}", registration.getId(), request.email(), request.eventSlug(), request.role());
    return new ApiMessageResponse("event_registered");
  }

  @PostMapping("/admin/notify")
  public ApiMessageResponse notify(@Valid @RequestBody AdminNotificationRequest request) {
    AdminNotification notification = notifications.save(new AdminNotification(request.title(), request.message(), request.audience()));
    log.info("Admin notification saved: id={}, audience={}, title={}", notification.getId(), request.audience(), request.title());
    return new ApiMessageResponse("notification_saved");
  }

  @PostMapping("/payments/webhook")
  public ResponseEntity<ApiMessageResponse> paymentsWebhook(@RequestBody String rawBody,
                                                           @RequestHeader(value = "x-razorpay-signature", required = false) String signature) {
    // Payment webhooks are currently disabled
    log.info("Payment webhook received but system is disabled");
    return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
        .body(new ApiMessageResponse("Payment system is currently disabled"));
  }

  @ExceptionHandler
  @ResponseStatus(HttpStatus.BAD_REQUEST)
  public ApiMessageResponse handleValidation(Exception ex) {
    log.warn("API request rejected: {}", ex.getMessage());
    return new ApiMessageResponse(ex.getMessage());
  }

  private String inviteUrl() {
    return properties.whitelist() != null && properties.whitelist().whatsappInviteUrl() != null ? properties.whitelist().whatsappInviteUrl() : "";
  }

  private static String extractDonationId(String rawBody) {
    String marker = "\"donation_id\"";
    int keyIndex = rawBody.indexOf(marker);
    if (keyIndex < 0) return "";
    int colonIndex = rawBody.indexOf(':', keyIndex + marker.length());
    if (colonIndex < 0) return "";
    int startQuote = rawBody.indexOf('"', colonIndex + 1);
    if (startQuote < 0) return "";
    int endQuote = rawBody.indexOf('"', startQuote + 1);
    if (endQuote < 0) return "";
    return rawBody.substring(startQuote + 1, endQuote).trim();
  }

  private static String hmacSha256Hex(String secret, String message) {
    try {
      Mac mac = Mac.getInstance("HmacSHA256");
      mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
      byte[] bytes = mac.doFinal(message.getBytes(StandardCharsets.UTF_8));
      StringBuilder hex = new StringBuilder(bytes.length * 2);
      for (byte b : bytes) {
        hex.append(String.format("%02x", b));
      }
      return hex.toString();
    } catch (Exception ex) {
      throw new IllegalStateException("Unable to verify webhook signature", ex);
    }
  }
}


