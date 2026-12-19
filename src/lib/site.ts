export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const pages = ["about", "solutions", "how-it-works", "impact", "join", "contact"] as const;
export type PageKey = (typeof pages)[number];
export const countries = ["cd", "rw", "ug", "tz", "ke"] as const;
export const roles = ["farmer", "buyer", "transporter", "cooperative", "partner"] as const;
export type Role = (typeof roles)[number];
export type Country = (typeof countries)[number];

export const countryLocations: Record<Country, readonly string[]> = {
  cd: [
    "Kinshasa", "Kongo Central", "Kwango", "Kwilu", "Mai-Ndombe", "Equateur",
    "Sud-Ubangi", "Nord-Ubangi", "Mongala", "Tshuapa", "Tshopo", "Bas-Uele",
    "Haut-Uele", "Ituri", "Nord-Kivu", "Sud-Kivu", "Maniema", "Kasai",
    "Kasai Central", "Kasai Oriental", "Lomami", "Sankuru", "Tanganyika",
    "Haut-Lomami", "Lualaba", "Haut-Katanga",
  ],
  rw: [
    "Kigali", "Northern Province", "Southern Province", "Eastern Province", "Western Province",
  ],
  ug: [
    "Central Region", "Eastern Region", "Northern Region", "Western Region",
    "Kampala", "Gulu", "Jinja", "Mbale", "Mbarara", "Fort Portal",
  ],
  tz: [
    "Arusha", "Dar es Salaam", "Dodoma", "Geita", "Iringa", "Kagera", "Katavi",
    "Kigoma", "Kilimanjaro", "Lindi", "Manyara", "Mara", "Mbeya", "Morogoro",
    "Mtwara", "Mwanza", "Njombe", "Pwani", "Rukwa", "Ruvuma", "Shinyanga",
    "Simiyu", "Singida", "Songwe", "Tabora", "Tanga", "Unguja Kaskazini",
    "Unguja Kusini", "Mjini Magharibi", "Pemba Kaskazini", "Pemba Kusini",
  ],
  ke: [
    "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Uasin Gishu", "Kiambu",
    "Kajiado", "Machakos", "Nyeri", "Meru", "Embu", "Kirinyaga",
    "Murang'a", "Nyandarua", "Laikipia", "Nandi", "Kericho", "Bomet", "Narok",
    "Baringo", "Elgeyo-Marakwet", "West Pokot", "Samburu", "Turkana", "Isiolo",
    "Marsabit", "Garissa", "Wajir", "Mandera", "Tana River", "Lamu",
    "Kilifi", "Kwale", "Taita-Taveta", "Kitui", "Makueni", "Tharaka-Nithi",
    "Kakamega", "Bungoma", "Busia", "Siaya", "Vihiga", "Migori", "Homa Bay",
    "Kisii", "Nyamira", "Trans-Nzoia",
  ],
};
