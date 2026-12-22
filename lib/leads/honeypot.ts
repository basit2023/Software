/**
 * Hidden spam-trap field. People never see it; bots fill it in.
 *
 * The name must not look like anything a browser autofills (not "website",
 * "url", "company", "fax"...). It used to be "website", and Chrome autofilled
 * it, so real visitors' messages were thrown away as spam.
 */
export const HONEYPOT_FIELD = "hp_x7q2";
