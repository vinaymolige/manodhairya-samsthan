package com.manodhairya.samsthanam;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public class AppProperties {
	private Whitelist whitelist = new Whitelist();
	private Admin admin = new Admin();
	private Razorpay razorpay = new Razorpay();

	public Whitelist whitelist() { return whitelist; }
	public void setWhitelist(Whitelist whitelist) { this.whitelist = whitelist; }

	public Admin admin() { return admin; }
	public void setAdmin(Admin admin) { this.admin = admin; }

	public Razorpay razorpay() { return razorpay; }
	public void setRazorpay(Razorpay razorpay) { this.razorpay = razorpay; }

	public static class Whitelist {
		private String whatsappInviteUrl;
		public String whatsappInviteUrl() { return whatsappInviteUrl; }
		public void setWhatsappInviteUrl(String whatsappInviteUrl) { this.whatsappInviteUrl = whatsappInviteUrl; }
	}

	public static class Admin {
		private String username = "admin";
		private String password = "change-me";
		public String username() { return username; }
		public void setUsername(String username) { this.username = username; }
		public String password() { return password; }
		public void setPassword(String password) { this.password = password; }
	}

	public static class Razorpay {
		private String keyId;
		private String keySecret;
		private String webhookSecret;
		private String currency = "INR";

		public String keyId() { return keyId; }
		public void setKeyId(String keyId) { this.keyId = keyId; }
		public String keySecret() { return keySecret; }
		public void setKeySecret(String keySecret) { this.keySecret = keySecret; }
		public String webhookSecret() { return webhookSecret; }
		public void setWebhookSecret(String webhookSecret) { this.webhookSecret = webhookSecret; }
		public String currency() { return currency; }
		public void setCurrency(String currency) { this.currency = currency; }
	}
}


