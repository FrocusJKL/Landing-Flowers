export type SiteImage = {
  width: number;
  height: number;
  src: string;
  srcSet: string;
  avif: string;
  avifSrcSet: string;
};

const localImage = (
  name: string,
  width: number,
  height: number,
  smallWidth: number,
): SiteImage => ({
  width,
  height,
  src: `/images/${name}.webp`,
  srcSet: `/images/${name}-${String(smallWidth)}.webp ${String(smallWidth)}w, /images/${name}.webp ${String(width)}w`,
  avif: `/images/${name}.avif`,
  avifSrcSet: `/images/${name}-${String(smallWidth)}.avif ${String(smallWidth)}w, /images/${name}.avif ${String(width)}w`,
});

export const images = {
  hero: localImage("hero", 1200, 1440, 600),
  ramoCrema: localImage("ramo-crema", 900, 1080, 600),
  ramoPapel: localImage("ramo-papel", 900, 1080, 600),
  ramoNube: localImage("ramo-nube", 900, 1080, 600),
  ramoSilvestre: localImage("ramo-silvestre", 900, 1080, 600),
  ramoVentana: localImage("ramo-ventana", 900, 1080, 600),
  ramoTaller: localImage("ramo-taller", 900, 1080, 600),
  taller: localImage("taller", 1200, 1000, 600),
  suscripcion: localImage("suscripcion", 1000, 1200, 600),
} satisfies Record<string, SiteImage>;
