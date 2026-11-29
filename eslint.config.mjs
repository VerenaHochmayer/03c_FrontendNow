// @ts-check
// Basis-Regeln kommen aus @nuxt/eslint (generiert in .nuxt/eslint.config.mjs).
// Darauf aufbauend: Qualitäts-Gate für AI-generierten wie handgeschriebenen Code
// (Schritt 4, Aufgabe B; Begründung im Nachtrag zum Technologie-ADR).
// Alle Regeln stehen auf "error": Der Pre-Commit-Hook und die CI brechen dann ab.
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    name: 'frontendnow/quality-gate',
    files: ['**/*.ts', '**/*.vue'],
    rules: {
      // Gegen `any` / fehlende Typen: `any` schaltet die Typprüfung still ab
      '@typescript-eslint/no-explicit-any': 'error',

      // Typische AI-Code-Smells
      // Ungenutzte Variablen, Imports und Parameter (Reste aus generierten Vorschlägen).
      // Ein führender Unterstrich markiert bewusst ungenutzte Parameter.
      '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrors: 'all',
      }],
      // Magic Numbers: Zahlen brauchen einen sprechenden Namen
      // (z. B. QUARTER_HOUR_IN_SECONDS statt 900). 0 und 1 sind als Start-/Schrittwert erlaubt.
      '@typescript-eslint/no-magic-numbers': ['error', {
        ignore: [-1, 0, 1],
        ignoreArrayIndexes: true,
        ignoreDefaultValues: true,
        ignoreEnums: true,
        ignoreReadonlyClassProperties: true,
        ignoreTypeIndexes: true,
      }],
      // Vergessene Debug-Ausgaben
      'no-console': 'error',
      'no-debugger': 'error',
    },
  },
)
