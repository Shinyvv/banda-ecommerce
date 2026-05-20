import { BUSINESS_WHATSAPP_URL } from "@/lib/constants/business";

const GENERAL_MESSAGE =
  "Hola! Quiero consultar por Banda Fotografica Talagante.";

export function getWhatsappGeneralUrl(): string {
  return `${BUSINESS_WHATSAPP_URL}?text=${encodeURIComponent(GENERAL_MESSAGE)}`;
}

export function getWhatsappProductUrl(productName: string): string {
  const message = `Hola! Me interesa este producto de Banda Fotografica: ${productName}`;
  return `${BUSINESS_WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function getWhatsappServiceUrl(serviceName: string): string {
  const message = `Hola! Quiero consultar por el servicio: ${serviceName}`;
  return `${BUSINESS_WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
