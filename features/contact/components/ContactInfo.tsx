import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  WHATSAPP_URL,
} from "@/lib/constants/contact";
import ContactDetailItem from "./ContactDetailItem";

function ContactInfo() {
  return (
    <div className="flex flex-col gap-8 lg:col-span-5">
      <div className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
          Get in touch
        </h2>
        <p className="text-base leading-relaxed text-gray-600 dark:text-gray-400">
          Have a project in mind, need a full-stack engineer, or want to
          collaborate? Send a message or reach out directly.
        </p>
      </div>

      <div className="space-y-6">
        <ContactDetailItem
          icon={<LocationOnOutlinedIcon sx={{ fontSize: 22 }} />}
          label="Location"
          value="Hetauda, Nepal"
        />
        <ContactDetailItem
          icon={<PhoneOutlinedIcon sx={{ fontSize: 22 }} />}
          label="Phone"
          value="+977 9840469397"
          href={`tel:${CONTACT_PHONE}`}
        />
        <ContactDetailItem
          icon={<EmailOutlinedIcon sx={{ fontSize: 22 }} />}
          label="Email"
          value={CONTACT_EMAIL}
          href={`mailto:${CONTACT_EMAIL}`}
        />
        <ContactDetailItem
          icon={<WhatsAppIcon sx={{ fontSize: 22 }} />}
          label="WhatsApp"
          value="Chat on WhatsApp"
          href={WHATSAPP_URL}
          external
        />
      </div>
    </div>
  );
}

export default ContactInfo;
