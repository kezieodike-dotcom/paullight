import { MessageCircle, Phone } from "lucide-react";

export function WhatsAppMark() {
  return (
    <span className="whatsapp-mark" aria-hidden="true">
      <MessageCircle />
      <Phone />
    </span>
  );
}
