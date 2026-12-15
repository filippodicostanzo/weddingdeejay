export default {
    googleFonts: {

        families: {

            // Aggiungi una famiglia di font con tutti gli stili e pesi
            'Tenor Sans': {
              wght: [400],
            },
            // Aggiungi un'altra famiglia di font con tutti gli stili e pesi
            // Georgia look-alike for devices that don't ship Georgia (Android, Linux)
            'Gelasio': {
                wght: [400],
                ital: [400],
            },
            'Poppins': {
                wght: [100, 400, 700, 900],
            },
            // Aggiungi un terzo font con pesi e stili specifici
            // Every weight the templates use (font-light … font-black). They were loaded from Google's
            // servers on each page; now they are downloaded at build time and self-hosted.
            'Montserrat': {
                wght: [100, 300, 400, 500, 600, 700, 800, 900],
            }
            // Continua ad aggiungere altre famiglie di font secondo necessità
        },
        download: true, // Se vuoi scaricare i font localmente
        inject: true, // Se vuoi che i font siano iniettati automaticamente nel CSS
    }
}