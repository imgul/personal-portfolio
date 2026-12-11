import { profile, ventures } from "./data";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const title = profile.headline.split("|")[0]?.trim() || "Senior Full Stack Engineer";
const focus = profile.headline
  .split("|")
  .slice(3)
  .map((item) => item.trim())
  .filter(Boolean)
  .join(" · ");
const company = ventures.find((venture) => venture.name === "SynergyFlow Labs");
const displayName = escapeHtml(profile.name);
const displayTitle = escapeHtml(title);
const displayFocus = escapeHtml(focus || "AI Systems · SaaS");
const displayCompanyRole = escapeHtml(company?.role || "Founder & CEO");
const displayCompany = escapeHtml(company?.name || "SynergyFlow Labs");
const displayEmail = escapeHtml(profile.email);
const displayPhone = escapeHtml(profile.phone);
const displayPhoneHref = escapeHtml(profile.phone.replace(/[^\d+]/g, ""));
const displayWebsite = escapeHtml(profile.website.replace(/^https?:\/\//, "").replace(/\/$/, ""));
const displayWebsiteHref = escapeHtml(profile.website);
const displayImageUrl = escapeHtml(new URL("/gulzaib-signature.jpg", profile.website).toString());
const displayLocation = escapeHtml(profile.location);
const displayLinkedIn = escapeHtml(profile.linkedin);
const displayGitHub = escapeHtml(profile.github);

/**
 * Email-client-friendly signature fragment: nested presentation tables,
 * inline styles, system fonts, and one hosted image from the portfolio's public assets.
 */
export function buildSignatureHtml(): string {
  return `<!-- Muhammad Gulzaib — email signature. Portrait hosted at ${displayImageUrl}. -->
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="620" style="width:620px; max-width:100%; border-collapse:collapse; font-family:Arial, Helvetica, sans-serif;">
  <tr>
    <td height="4" bgcolor="#6376ff" style="height:4px; background-color:#6376ff; font-size:0; line-height:0;">&nbsp;</td>
  </tr>
  <tr>
    <td bgcolor="#0c1428" style="background-color:#0c1428; padding:22px 24px 20px;">
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="width:100%; border-collapse:collapse;">
        <tr>
          <td width="100" valign="middle" style="width:100px; padding-right:20px;">
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="90" height="90" style="width:90px; height:90px; border-collapse:collapse;">
              <tr>
                <td width="90" height="90" align="center" valign="middle" bgcolor="#566bfa" style="width:90px; height:90px; padding:4px; background-color:#566bfa;">
                  <a href="${displayWebsiteHref}" style="display:block; border:0; text-decoration:none;">
                    <img src="${displayImageUrl}" width="82" height="82" alt="Portrait of Muhammad Gulzaib" border="0" style="display:block; width:82px; height:82px; border:0; outline:none; text-decoration:none;" />
                  </a>
                </td>
              </tr>
            </table>
          </td>
          <td valign="middle" style="padding:0;">
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="width:100%; border-collapse:collapse;">
              <tr>
                <td align="left" style="padding:0; color:#9eabc8; font-family:Arial, Helvetica, sans-serif; font-size:8px; line-height:12px; font-weight:bold; letter-spacing:1.2px;">PERSONAL / PROFESSIONAL</td>
                <td align="right" style="padding:0; color:#b9c3d7; font-family:Arial, Helvetica, sans-serif; font-size:9px; line-height:12px; letter-spacing:0.3px;">${displayLocation.toUpperCase()}</td>
              </tr>
              <tr>
                <td colspan="2" style="padding:8px 0 0; color:#f5f7fc; font-family:Arial, Helvetica, sans-serif; font-size:28px; line-height:32px; font-weight:bold; letter-spacing:-1px;">${displayName}</td>
              </tr>
              <tr>
                <td colspan="2" style="padding:3px 0 0; color:#c1cadb; font-family:Arial, Helvetica, sans-serif; font-size:13px; line-height:19px;">${displayTitle}&nbsp;&middot;&nbsp;${displayFocus}</td>
              </tr>
              <tr>
                <td colspan="2" style="padding:10px 0 0; color:#aeb9d0; font-family:Arial, Helvetica, sans-serif; font-size:10px; line-height:15px; letter-spacing:0.5px;">
                  <span style="color:#8494ff; font-size:12px;">&#9679;</span>&nbsp; ${displayCompanyRole}&nbsp;&nbsp;<span style="color:#69789e;">/</span>&nbsp;&nbsp;<strong style="color:#e2e7f2; font-weight:bold;">${displayCompany}</strong>
                </td>
              </tr>
              <tr>
                <td colspan="2" style="padding:11px 0 0; color:#cbd3e2; font-family:Arial, Helvetica, sans-serif; font-size:10px; line-height:15px;">
                  <a href="${displayLinkedIn}" style="color:#cbd3e2; text-decoration:none;">LinkedIn</a>
                  <span style="color:#657291;">&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                  <a href="${displayGitHub}" style="color:#cbd3e2; text-decoration:none;">GitHub</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td bgcolor="#f3f5fa" style="background-color:#f3f5fa; border-top:1px solid #dce2ed;">
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="width:100%; border-collapse:collapse;">
        <tr>
          <td width="44%" valign="middle" style="width:44%; padding:11px 14px 12px 20px;">
            <span style="color:#7c879b; font-family:Arial, Helvetica, sans-serif; font-size:8px; line-height:12px; letter-spacing:1px;">EMAIL</span><br />
            <a href="mailto:${displayEmail}" style="color:#19233c; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:17px; font-weight:bold; text-decoration:none;">${displayEmail}</a>
          </td>
          <td width="31%" valign="middle" style="width:31%; padding:11px 13px 12px; border-left:1px solid #dce2ed;">
            <span style="color:#7c879b; font-family:Arial, Helvetica, sans-serif; font-size:8px; line-height:12px; letter-spacing:1px;">PHONE</span><br />
            <a href="tel:${displayPhoneHref}" style="color:#19233c; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:17px; font-weight:bold; text-decoration:none;">${displayPhone}</a>
          </td>
          <td width="25%" valign="middle" style="width:25%; padding:11px 15px 12px 13px; border-left:1px solid #dce2ed;">
            <span style="color:#7c879b; font-family:Arial, Helvetica, sans-serif; font-size:8px; line-height:12px; letter-spacing:1px;">WEB</span><br />
            <a href="${displayWebsiteHref}" style="color:#19233c; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:17px; font-weight:bold; text-decoration:none;">${displayWebsite}</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

export const signaturePlainText = [
  profile.name,
  `${title} · ${focus || "AI Systems · SaaS"}`,
  `${company?.role || "Founder & CEO"} · ${company?.name || "SynergyFlow Labs"}`,
  `Email: ${profile.email}`,
  `Phone: ${profile.phone}`,
  `Website: ${profile.website}`,
  `LinkedIn: ${profile.linkedin}`,
  `GitHub: ${profile.github}`,
  profile.location,
].join("\n");
