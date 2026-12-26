import celebrationVideoUrl from '../assets/video/dulce-yanid.mp4';
import celebrationPosterUrl from '../assets/video/dulce-yanid-poster.jpg';
import dinnerTableUrl from '../assets/images/dinner_table_ambiance_1798314184174.jpg';

/**
 * CONFIGURACIÓN PRINCIPAL DE LA INVITACIÓN
 * ----------------------------------------
 * Reemplaza el valor de NUMERO_WHATSAPP_DULCE_YANID con el número real
 * incluyendo código de país, sin espacios, sin signo "+" y sin guiones.
 *
 * Ejemplo Canadá / EE.UU.: '15145550199'
 * Ejemplo México:          '5215551234567'
 * Ejemplo Colombia:        '573001234567'
 */
export const NUMERO_WHATSAPP_DULCE_YANID: string = '15148365249';

export const EVENT_CONFIG = {
  honoreeName: 'Dulce Yanid',
  eyebrow: 'Estás invitado a celebrar a',
  dateLabel: 'Martes 29 de diciembre',
  dateShort: 'Martes 29',
  timeLabel: '5:30 PM',
  /**
   * Fecha objetivo en hora de Montréal (EST, UTC-5):
   * Martes 29 de diciembre de 2026 a las 5:30 PM
   */
  targetIsoDate: '2026-12-29T17:30:00-05:00',
  venueName: 'Restaurant Paté Palo',
  address: '2534 Rue Beaubien E, Montréal, QC H1Y 1G2',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=2534+Rue+Beaubien+E,+Montr%C3%A9al,+QC+H1Y+1G2',
  menuUrl: 'https://restaurantpatepalo.com/menu/',
  videoSrc: celebrationVideoUrl,
  videoFallbackSrc: './celebracion-dulce-yanid.mp4',
  videoPosterSrc: celebrationPosterUrl,
  dinnerImageSrc: dinnerTableUrl,
  invitationMessage:
    'Hay momentos especiales que se vuelven inolvidables cuando se comparten con las personas que más queremos. Te espero para brindar, cenar y celebrar juntos una noche muy especial.',
  reservationNote:
    'Esta celebración cuenta con una reservación especial. Para asegurar tu lugar en la mesa, es muy importante confirmar tu asistencia con anticipación.',
} as const;

export function buildCalendarIcsContent(): string {
  const startUtc = '20261229T223000Z';
  const endUtc = '20261230T013000Z';
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Celebracion Dulce Yanid//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:dulce-yanid-20261229@invitacion`,
    `DTSTAMP:20261226T120000Z`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:Celebración de ${EVENT_CONFIG.honoreeName}`,
    `DESCRIPTION:Celebración de ${EVENT_CONFIG.honoreeName} en ${EVENT_CONFIG.venueName}. Es una reservación, por favor confirma tu asistencia.`,
    `LOCATION:${EVENT_CONFIG.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
