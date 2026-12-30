# WYA (Where You At)

Een app om je vrienden terug te vinden op een festival. Je maakt een crew, je vrienden scannen je QR-code en een kompaspijl wijst je naar hen toe.

## Schermen

- **Start:** bijnaam kiezen, crew maken of joinen
- **Scan:** QR-code scannen of de code typen
- **Crew:** je vrienden en hoe ver ze zijn
- **Kompas:** pijl en afstand naar één vriend

## Expo-features

- Location
- Magnetometer
- Camera

## Starten

1. `npm install`
2. Maak een `.env.local` met `EXPO_PUBLIC_SUPABASE_URL` en `EXPO_PUBLIC_SUPABASE_KEY` (waarden op digitap bij uploadzone)
3. `npx expo start` en scan de QR-code met Expo Go

## AI-gebruik

Met hulp van AI (Claude) gemaakt:

- Supabase: `supabase.ts`, `api.ts` en `schema.sql`
- Styling: `theme.ts`, `Logo`, `CompassDial`, `LocationOffIcon` en de StyleSheets
- De vloeiende kompasbeweging: `useSmoothRotation.ts`. (eigen hooks moesten zonder AI maar het werkte ook zonder deze hook maar gewoon vrij haperend)
