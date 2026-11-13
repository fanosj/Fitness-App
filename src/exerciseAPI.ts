import { Exercise } from "./models"

export async function loadExercises() : Promise<APIdata>{
    const response = await fetch("https://wger.de/api/v2/exerciseinfo/?limit=1000")
    if(!response.ok) {
        throw new Error("Hiba: " + response.status)
    }
    const data = await response.json()
    return data
}
export interface APIdata{
    count : number
    results : result[]
}
interface result{
    id : number;
    category : category
    muscles : muscle[]
    muscles_secondary : muscle[]
    equipment : equipment[]
    images : image[]
    translations : translation[]
}
interface category {
    id : number
    name : string
}
interface muscle {
    id : number
    name : string
    name_en : string
    is_front : boolean
    image_url_main : string
    image_url_secondary : string
}
interface equipment {
    id : number
    name : string
}
interface translation {
    id : number
    name : string
    description : string
    description_source : string
    language : number
}
interface image {
    id : number
    exercise : number
    image : string
    thumbnails : thumbnail | null
    is_main : boolean
}
interface thumbnail {
    small : string
    medium : string
}
export function toExercise(data : result): Exercise{
    return {
        id : data.id,
        name : data.translations.find(t => t.language === 2)?.name ?? "no name found",
        muscleGroups : data.muscles.map(m => m.name_en || m.name),
        secondaryMuscleGroups : data.muscles_secondary.map(m => m.name_en),
        category : data.category.name,
        equipment : data.equipment.map(eq => eq.name),
        pictureUrl : data.images.find(i => i.is_main)?.thumbnails?.medium ?? null
    }
}