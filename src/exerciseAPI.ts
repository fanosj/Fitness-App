import { Exercise } from "./models"

export async function loadExercises() : Promise<ApiResponse>{
    const response = await fetch("https://wger.de/api/v2/exerciseinfo/?limit=1000")
    if(!response.ok) {
        throw new Error("Request failed: " + response.status)
    }
    const data = await response.json()
    return data
}
export interface ApiResponse{
    count : number
    results : ApiExercise[]
}
interface ApiExercise{
    id : number;
    category : ApiCategory
    muscles : ApiMuscle[]
    muscles_secondary : ApiMuscle[]
    equipment : ApiEquipment[]
    images : ApiImage[]
    translations : ApiTranslation[]
}
interface ApiCategory {
    id : number
    name : string
}
interface ApiMuscle {
    id : number
    name : string
    name_en : string
    is_front : boolean
    image_url_main : string
    image_url_secondary : string
}
interface ApiEquipment {
    id : number
    name : string
}
interface ApiTranslation {
    id : number
    name : string
    description : string
    description_source : string
    language : number
}
interface ApiImage {
    id : number
    exercise : number
    image : string
    thumbnails : ApiThumbnail | null
    is_main : boolean
}
interface ApiThumbnail {
    small : string
    medium : string
}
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
