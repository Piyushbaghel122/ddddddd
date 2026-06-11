import twilio from "twilio";

const PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;

class PhoneOtpValidationError extends Error {
  status = 400;
}

function getVerifyService() {
  const accountSid = process.env.TWILLIO_ACCOUNT_ID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

  if (!accountSid || !authToken || !verifyServiceSid) {
    throw new Error(
      "Twilio is not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_VERIFY_SERVICE_SID"
    );
  }

  return twilio(accountSid, authToken).verify.v2.services(verifyServiceSid);
}

export function normalizePhone(phone: unknown) {
  const normalizedPhone = String(phone ?? "").replace(/[\s()-]/g, "");

  if (!PHONE_PATTERN.test(normalizedPhone)) {
    throw new PhoneOtpValidationError(
      "Phone number must use E.164 format, for example +919876543210"
    );
  }
  return normalizedPhone;
}

export async function sendPhoneOtp(phone: unknown) {
  const to = normalizePhone(phone);
  const verification = await getVerifyService().verifications.create({
    to,
    channel: "sms",
  });

  return {
    phone: to,
    status: verification.status,
  };
}

export async function verifyPhoneOtp(phone: unknown, otp: unknown) {
  const to = normalizePhone(phone);
  const code = String(otp ?? "").trim();

  if (!/^\d{4,10}$/.test(code)) {
    throw new PhoneOtpValidationError("A valid OTP code is required");
  }

  const verification = await getVerifyService().verificationChecks.create({
    to,
    code,
  });

  return {
    phone: to,
    verified: verification.status === "approved",
    status: verification.status,
  };
}
