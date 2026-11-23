import { Exercise } from "./models"
/**
 * Itt kérjük le a wger api-tól a feladatokat, ami jelenleg hardcoded 1000 (jelenleg 1000 alatti feladat van összesen
 * és egy ideje nem frissült, szóval friss, de később átírható hogy api kérésből legyen hány feladat érhető el és annyit kér le)
 * @returns A lekért feladatok ApiResponse objektumként
 * @throws Error ha nem ok a válasz
 */
export async function loadExercises() : Promise<ApiResponse>{
    const response = await fetch("https://wger.de/api/v2/exerciseinfo/?limit=1000")
    if(!response.ok) {
        throw new Error("Request failed: " + response.status)
    }
    const data = await response.json()
    return data
}
/** Maga az api lekérdezés adatai*/
export interface ApiResponse{
    count : number
    results : ApiExercise[]
}
/**Az egyes edzések fontos adatai */
interface ApiExercise{
    id : number;
    category : ApiCategory
    muscles : ApiMuscle[]
    muscles_secondary : ApiMuscle[]
    equipment : ApiEquipment[]
    images : ApiImage[]
    translations : ApiTranslation[]
}
/**Kategóriák adatai */
interface ApiCategory {
    id : number
    name : string
}
/**Az izmok adatai */
interface ApiMuscle {
    id : number
    name : string
    name_en : string
    is_front : boolean
    image_url_main : string
    image_url_secondary : string
}
/**A gépek adatai */
interface ApiEquipment {
    id : number
    name : string
}
/**A fordítás adatai */
interface ApiTranslation {
    id : number
    name : string
    description : string
    description_source : string
    language : number
}
/**Képek adatai */
interface ApiImage {
    id : number
    exercise : number
    image : string
    thumbnails : ApiThumbnail | null
    is_main : boolean
}
/**Szintén kép adatok */
interface ApiThumbnail {
    small : string
    medium : string
}

/**
 * Megkap egy apiExercise-ot, majd sima Exercise-szá alakítja, figyelve hogy vannak olyan adatok amikről nem biztos, hogy megvannak
 * és jelenleg az angol nyelvű változat van hard code-olva bele 
 * @param apiExercise - az api-tól kapott feladat
 * @returns Exercise típusú feladat 
 */
export function toExercise(apiExercise : ApiExercise): Exercise{
    return {
        id : apiExercise.id,
        name : apiExercise.translations.find(t => t.language === 2)?.name ?? "Unnamed exercise",
        muscleGroups : apiExercise.muscles.map(m => m.name_en || m.name),
        secondaryMuscleGroups : apiExercise.muscles_secondary.map(m => m.name_en || m.name),
        category : apiExercise.category.name,
        equipment : apiExercise.equipment.map(eq => eq.name),
        pictureUrl : apiExercise.images.find(i => i.is_main)?.thumbnails?.medium ?? null
    }
}
