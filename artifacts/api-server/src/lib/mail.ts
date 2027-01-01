import nodemailer from "nodemailer";
import { all, sql } from "./db";
import { logger } from "./logger";

const smtp = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
  return SMTP_HOST && SMTP_USER && SMTP_PASS && MAIL_FROM ? { host: SMTP_HOST, port: Number(SMTP_PORT ?? 465), user: SMTP_USER, pass: SMTP_PASS, from: MAIL_FROM } : null;
};
export const isMailConfigured = () => !!smtp();
export const canSendMail = () => isMailConfigured() || process.env.NODE_ENV !== "production";
export const appOrigin = () => process.env.APP_ORIGIN ?? `https://${(process.env.REPLIT_DOMAINS ?? "").split(",")[0]}`;

const TEXT = {
  verify: ["Confirm your email · تأكيد البريد", "Confirm your email address for Masar:\nلتأكيد البريد الإلكتروني في مسار:"],
  reset: ["Reset your password · تعيين كلمة المرور", "Set a new password (valid for 1 hour):\nلتعيين كلمة مرور جديدة (صالح لساعة):"],
  activate: ["Activate your account · تفعيل الحساب", "Your request was approved. Set your password:\nتمت الموافقة على الطلب. لتعيين كلمة المرور:"],
  invite: ["Invitation to Masar · دعوة إلى مسار", "You are invited to Masar:\nدعوة للانضمام إلى مسار:"],
  notice: ["Update on your registration · تحديث على الطلب", "There is an update on your Masar registration:\nيوجد تحديث على طلب التسجيل في مسار:"],
} as const;

/**
 * Sends a transactional message. Without SMTP settings, development captures it in dev_email_outbox
 * (readable only through the `outbox` script, never over HTTP). Production never stores tokens.
 */
export async function sendMail(to: string, kind: keyof typeof TEXT, path: string, extra = "") {
  const [subject, intro] = TEXT[kind];
  const body = `${intro}\n\n${appOrigin()}${path}\n${extra ? `\n${extra}\n` : ""}\nMasar · مسار`;
  const s = smtp();
  try {
    if (s) {
      await nodemailer.createTransport({ host: s.host, port: s.port, secure: s.port === 465, auth: { user: s.user, pass: s.pass } }).sendMail({ from: s.from, to, subject, text: body });
    } else if (process.env.NODE_ENV !== "production") {
      await all(sql`INSERT INTO dev_email_outbox(recipient, subject, body) VALUES (${to}, ${subject}, ${body})`);
    } else {
      throw Object.assign(new Error("Email service is not configured"), { status: 503, code: "email_unavailable" });
    }
  } catch (err) {
    logger.error({ kind }, "Email delivery failed");
    if ((err as { status?: number }).status === 503) throw err;
    throw Object.assign(new Error("Email delivery failed"), { status: 503, code: "email_delivery_failed" });
  }
}
