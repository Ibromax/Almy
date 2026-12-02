const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`

/** Resolve a file in public/assets, respecting the deploy base path. */
export const asset = (file: string) => `${base}assets/${file}`

/** Resolve any file in public/, respecting the deploy base path. */
export const publicFile = (file: string) => `${base}${file}`

export const routerBasename = base.replace(/\/$/, '') || '/'
