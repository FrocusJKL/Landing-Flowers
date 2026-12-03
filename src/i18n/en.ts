import { es, type Dictionary } from "./es";

/**
 * TODO(i18n): traducir el diccionario inglés antes de habilitarlo en producción.
 *
 * El contrato de tipos ya está preparado. Cuando exista una traducción revisada,
 * sustituir este espejo por los textos en inglés y agregar `en` a los diccionarios
 * del provider. Mientras tanto el sitio se publica únicamente en español.
 */
export const en = { ...es } satisfies Dictionary;
